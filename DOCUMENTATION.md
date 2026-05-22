# BrokerRegistry Smart Contract

## 1. Propósito General

El contrato inteligente **`BrokerRegistry`** actúa como un libro mayor descentralizado (Ledger) para una plataforma de brokeraje. Su principal objetivo es registrar de forma inmutable las operaciones financieras de los usuarios (compras y ventas de activos) manteniendo así una trazabilidad y transparencia completa.

La arquitectura del contrato se basa en un modelo híbrido:
* **Activos Simulados:** El volumen, el precio y el tipo de activo (identificado únicamente por su código ISIN) son datos de registro. El contrato no emite tokens ERC-20 reales para los activos financieros.
* **Comisiones Reales:** El coste por uso de la plataforma (comisión de intermediación) se calcula dinámicamente y se cobra en moneda nativa real (ETH/Wei).

Esta estructura permite auditar el portafolio de cualquier cliente y su historial de operaciones en tiempo real directamente desde la blockchain.

---

## 2. Arquitectura de Datos

Para optimizar los costes de almacenamiento en la red Ethereum, el contrato utiliza estructuras de datos y *mappings* específicos:

### Estructura Principal: `Transaction`
Cada vez que un usuario opera, se guarda un recibo inmutable con la siguiente estructura:

| Propiedad | Tipo | Descripción |
| :--- | :--- | :--- |
| `isin` | `string` | Identificador único del activo (ej: "US0378331005" o "BTC"). |
| `opType` | `string` | Tipo de orden: `"BUY"` (Compra) o `"SELL"` (Venta). |
| `amount` | `uint256` | Cantidad de unidades transaccionadas. |
| `price` | `uint256` | Precio de mercado en el momento de la ejecución. |
| `commissionPaid` | `uint256` | Cantidad **real** en Wei pagada al broker por la operación. |
| `timestamp` | `uint256` | Marca de tiempo del bloque en formato Unix. |

### Estado Global (Mappings)
* **`transactionHistory`**: Registra el array cronológico de structs `Transaction` asociados a la dirección de cada usuario.
* **`portfolios`**: Un doble mapeo (`Usuario -> ISIN -> Cantidad`) que mantiene el balance exacto y en tiempo real de unidades disponibles por cliente.
* **`userIsins`**: Un array auxiliar que guarda los códigos ISIN con los que un usuario ha interactuado. Es vital para permitir que el Frontend reconstruya la cartera completa sin consultar índices externos.
* **`isIsinTracked`**: Un mapeo de control booleano para evitar que un mismo código ISIN se duplique en el array `userIsins`.

---

## 3. Roles y Permisos

El contrato define dos niveles de interacción:

1.  **Administrador (Owner):** Es la cuenta que despliega el contrato. Tiene privilegios exclusivos (protegidos por el modificador `onlyOwner`) para alterar el porcentaje de comisiones y retirar las ganancias acumuladas hacia su propia billetera.
2.  **Clientes (Usuarios):** Cualquier dirección pública (*wallet*) que interactúe con las funciones de compra y venta. Deben pagar la comisión correspondiente en ETH para que sus operaciones queden registradas.

---

## 4. Referencia de Funciones (API)

### Funciones Administrativas (Escritura)

* `setCommissionPercentage(uint256 _newPercentage)`
    * **Descripción:** Actualiza la comisión global que el broker cobra por operación.
    * **Nota Matemática:** El valor se expresa en **puntos básicos (bps)**, donde **100 bps = 1%**. (Ej: Para configurar un 0.5%, se debe ingresar `50`).
* `withdrawEarnings()`
    * **Descripción:** Transfiere el 100% de los fondos acumulados en la variable `totalCommissionsCollected` a la cuenta del Owner y reinicia el contador contable a cero.
    * **Seguridad:** Verifica que haya saldo disponible antes de intentar la transferencia.

### Funciones de Negociación (Escritura / *Payable*)

* `buyAsset(string _isin, uint256 _amount, uint256 _price)`
    * **Descripción:** Añade unidades al portafolio del cliente y registra la operación como `"BUY"`.
    * **Requisito:** El usuario debe enviar adjunto en el `msg.value` la cantidad exacta de comisión en Wei, calculada como: `(amount * price * commissionPercentage) / 10000`.
* `sellAsset(string _isin, uint256 _amount, uint256 _price)`
    * **Descripción:** Resta unidades del portafolio del cliente y registra la operación como `"SELL"`.
    * **Requisito 1:** El cliente debe poseer una cantidad igual o superior del activo en su portafolio (`getAssetBalance`).
    * **Requisito 2:** Requiere el pago exacto de la comisión en Wei adjunto en el `msg.value`.

### Funciones de Lectura (View / Gratuitas)

* `getAssetBalance(address _user, string _isin)`: Devuelve la cantidad de unidades que posee un usuario de un activo concreto.
* `getUserPortfolioIsins(address _user)`: Devuelve un array de *strings* con todos los ISINs en los que el usuario tiene o tuvo posiciones.
* `getTransactionHistory(address _user)`: Devuelve el array completo de structs `Transaction` para auditoría e historial en el Frontend.

---

## 5. Eventos Emitidos

El contrato emite eventos indexados para facilitar la escucha y reactividad desde aplicaciones web (Web3/Ethers.js):

* `AssetPurchased`: Se emite tras una compra exitosa. Indexa la dirección del usuario.
* `AssetSold`: Se emite tras una venta exitosa. Indexa la dirección del usuario.
* `CommissionChanged`: Se emite cuando el Owner actualiza la tasa del broker (muestra el valor antiguo y el nuevo).
* `EarningsWithdrawn`: Se emite como recibo de extracción de liquidez por parte del Owner.

---

## 6. Manejo de Liquidez Externa
El contrato incluye una función `receive() external payable` que le permite aceptar inyecciones directas de ETH desde cualquier billetera sin necesidad de llamar a una función específica. Cualquier ETH recibido por esta vía se suma automáticamente a la variable `totalCommissionsCollected` para mantener la coherencia contable.
