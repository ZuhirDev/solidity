# 🌐 BrokerRegistry: Ledger Descentralizado para Brokeraje

<p align="center">
  <img src="https://img.shields.io/badge/Solidity-%23363636.svg?style=for-the-badge&logo=solidity&logoColor=white" />
  <img src="https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Remix-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white" />
</p>

`BrokerRegistry` es un contrato inteligente desarrollado en **Solidity 0.8.20** que actúa como el motor contable de una plataforma de inversión. Utiliza un modelo híbrido, registra operaciones de activos financieros usando identificadores universales (ISIN o Tickers), mientras procesa el pago de comisiones de intermediación reales en la blockchain mediante Ether.

---

## 💎 Características Principales

* **Modelo Híbrido**: Registro inmutable de volumen y precios de mercado simulados, combinado con liquidación de comisiones reales en Wei.
* **Ultra Eficiencia de Gas**: Al no emitir tokens (estándar ERC-20), minimiza drásticamente los costes de red almacenando únicamente los metadatos de la operación.
* **Portafolio On-Chain**: Seguimiento exacto de balances de usuarios y reconstrucción completa del historial de transacciones directamente desde la blockchain.
* **Comisiones Dinámicas**: Gestión administrativa mediante puntos básicos (BPS) para ajustar la tasa del broker y recaudar la liquidez generada de forma segura.
* **Sincronización Web3**: Arquitectura orientada a eventos para una integración fluida y en tiempo real con interfaces Frontend (React/Ethers.js).

---

## 📂 Documentación Técnica

Para un análisis profundo del contrato, sus métodos y la lógica matemática de comisiones, consulta nuestra documentación detallada:

👉 **[DOCUMENTATION.md](./DOCUMENTATION.md)**
* *Desglose de funciones administrativas y transaccionales.*
* *Estructuras de datos (Structs) y mappings de optimización.*
* *Análisis de eventos y medidas de seguridad.*

---

## 🚀 Guía de Operación Rápida

### 1. Despliegue
1. Carga `BrokerRegistry.sol` en [Remix IDE](https://remix.ethereum.org/).
2. Compila con la versión `0.8.20`.
3. Despliega en **Remix VM** o en una red de prueba (ej: **Sepolia**). 
4. *Nota:* Al desplegar, debes pasar el porcentaje de comisión inicial en puntos básicos (ej: `100` para un 1%).

### 2. Flujo de Trabajo
1.  **Administrador**: Ajusta las comisiones de la plataforma usando `setCommissionPercentage` y recauda los beneficios en ETH con `withdrawEarnings`.
2.  **Inversor (Frontend)**: Ejecuta `buyAsset` o `sellAsset` adjuntando en el campo `Value` **únicamente** la comisión exigida en Wei, no el coste total del activo.
3.  **Auditoría**: Las DApps pueden consultar la cartera completa de un cliente mediante `getMyPortfolio` e inspeccionar sus recibos con `getTransactionHistory`.

---

## 📊 Arquitectura Visual

```mermaid
graph TD
    A[Administrador del Broker] -->|Ajusta % Comisiones| B(Smart Contract: BrokerRegistry)
    A -->|Retira Ganancias en ETH| B
    
    U[Inversor / Cliente] -->|Paga comisión en Wei| B
    
    B -->|Graba Transacción y Balance| L[Blockchain Ledger]
    
    L -.->|Eventos en Tiempo Real| F[Frontend / Web3 App]
```

---
> ⚠️ **Este proyecto es de carácter académico y no está destinado a producción ni uso financiero real.**
