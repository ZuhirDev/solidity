// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title BrokerRegistry
 * @author 
 * @notice Contrato que actúa como un libro contable para registrar operaciones financieras.
 * Monitorea el volumen global de transacciones, gestiona un portafolio e indexa comisiones exactas para el admin.
 */
contract BrokerRegistry {

    // ==========================================
    // VARIABLES GLOBALES
    // ==========================================

    address public owner;
    uint256 public commissionPercentage;     // En puntos básicos (ej: 50 = 0.5%)
    uint256 public totalCommissionsCollected; // Fondos acumulados legítimos del administrador
    uint256 public totalTrades;               // NUEVO: Contador global e histórico de todas las operaciones ejecutadas

    // ==========================================
    // ESTRUCTURAS DE DATOS (STRUCTS)
    // ==========================================

    /**
     * @notice Registro individual de una operación financiera simulada.
     */
    struct Transaction {
        string isin;
        string opType; // "BUY" o "SELL"
        uint256 amount;
        uint256 price;
        uint256 commissionPaid;
        uint256 timestamp;
    }

    // ==========================================
    // MAPPINGS (ESTADO GLOBAL)
    // ==========================================

    // Historial cronológico de operaciones por usuario
    mapping(address => Transaction[]) private transactionHistory;

    // Portafolio: Usuario => ISIN => Cantidad acumulada
    mapping(address => mapping(string => uint256)) private portfolios;

    // Índice auxiliar de ISINs por usuario
    mapping(address => string[]) private userIsins;

    // Control interno para evitar duplicados de ISINs
    mapping(address => mapping(string => bool)) private isIsinTracked;

    // ==========================================
    // EVENTOS (EVENTS)
    // ==========================================

    event AssetPurchased(address indexed user, string isin, uint256 amount, uint256 price, uint256 commission);
    event AssetSold(address indexed user, string isin, uint256 amount, uint256 price, uint256 commission);
    event CommissionChanged(uint256 oldPercentage, uint256 newPercentage);
    event EarningsWithdrawn(address indexed owner, uint256 amount);

    // ==========================================
    // MODIFICADORES (MODIFIERS)
    // ==========================================

    /**
     * @notice Restringe funciones exclusivamente al administrador del contrato.
     */
    modifier onlyOwner() {
        require(msg.sender == owner, "Solo el owner puede ejecutar esta accion");
        _;
    }

    // ==========================================
    // CONSTRUCTOR
    // ==========================================

    /**
     * @notice Inicializa el contrato estableciendo el owner y la comisión inicial.
     */
    constructor(uint256 _initialCommissionPercentage) {
        owner = msg.sender;
        commissionPercentage = _initialCommissionPercentage;
        totalTrades = 0;
    }

    // ==========================================
    // FUNCIONES ADMINISTRATIVAS (OWNER)
    // ==========================================

    /**
     * @notice Actualiza la comisión global del broker en puntos básicos.
     */
    function setCommissionPercentage(uint256 _newPercentage) external onlyOwner {
        emit CommissionChanged(commissionPercentage, _newPercentage);
        commissionPercentage = _newPercentage;
    }

    /**
     * @notice Retira todas las ganancias acumuladas por comisiones.
     */
    function withdrawEarnings() external onlyOwner {
        uint256 balanceToWithdraw = totalCommissionsCollected;
        require(balanceToWithdraw > 0, "No hay ganancias para retirar");

        totalCommissionsCollected = 0; 
        
        (bool success, ) = payable(owner).call{value: balanceToWithdraw}("");
        require(success, "Fallo en la transferencia de ganancias");
        
        emit EarningsWithdrawn(owner, balanceToWithdraw);
    }

    // ==========================================
    // FUNCIONES DE NEGOCIACIÓN (USUARIOS)
    // ==========================================

    /**
     * @notice Ejecuta una compra de activos financieros.
     */
    function buyAsset(string calldata _isin, uint256 _amount, uint256 _price) external payable {
        uint256 totalVolume = _amount * _price;
        uint256 requiredCommission = (totalVolume * commissionPercentage) / 10000;

        require(msg.value == requiredCommission, "Debe enviar la comision exacta en ETH");

        portfolios[msg.sender][_isin] += _amount;

        if (!isIsinTracked[msg.sender][_isin]) {
            userIsins[msg.sender].push(_isin);
            isIsinTracked[msg.sender][_isin] = true;
        }

        totalCommissionsCollected += msg.value;
        totalTrades++;

        transactionHistory[msg.sender].push(Transaction({
            isin: _isin,
            opType: "BUY",
            amount: _amount,
            price: _price,
            commissionPaid: msg.value,
            timestamp: block.timestamp
        }));

        emit AssetPurchased(msg.sender, _isin, _amount, _price, msg.value);
    }

    /**
     * @notice Ejecuta una venta de activos financieros.
     */
    function sellAsset(string calldata _isin, uint256 _amount, uint256 _price) external payable {
        require(portfolios[msg.sender][_isin] >= _amount, "No tienes suficientes activos para vender");

        uint256 totalVolume = _amount * _price;
        uint256 requiredCommission = (totalVolume * commissionPercentage) / 10000;

        require(msg.value == requiredCommission, "Debe enviar la comision exacta en ETH");

        portfolios[msg.sender][_isin] -= _amount;
        totalCommissionsCollected += msg.value;
        totalTrades++;

        transactionHistory[msg.sender].push(Transaction({
            isin: _isin,
            opType: "SELL",
            amount: _amount,
            price: _price,
            commissionPaid: msg.value,
            timestamp: block.timestamp
        }));

        emit AssetSold(msg.sender, _isin, _amount, _price, msg.value);
    }

    // ==========================================
    // FUNCIONES DE CONSULTA (VIEW)
    // ==========================================

    /**
     * @notice Devuelve el balance de un activo específico para un usuario.
     */
    function getAssetBalance(address _user, string calldata _isin) external view returns (uint256) {
        return portfolios[_user][_isin];
    }

    /**
     * @notice Devuelve todos los ISINs registrados en el portafolio del usuario.
     */
    function getUserPortfolioIsins(address _user) external view returns (string[] memory) {
        return userIsins[_user];
    }

    /**
     * @notice Devuelve el historial completo de transacciones de un usuario.
     */
    function getTransactionHistory(address _user) external view returns (Transaction[] memory) {
        return transactionHistory[_user];
    }

    // ==========================================
    // RECEIVER (INYECCIÓN DE LIQUIDEZ EXTERNA)
    // ==========================================

    /**
     * @notice Permite recibir ETH directamente en el contrato.
     */
    receive() external payable {
        totalCommissionsCollected += msg.value; 
    }
}