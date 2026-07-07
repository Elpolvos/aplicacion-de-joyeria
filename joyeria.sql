-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 04-05-2026 a las 03:33:11
-- Versión del servidor: 11.5.2-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `joyeria`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `catalogo`
--

CREATE TABLE `catalogo` (
  `id_producto` int(1) NOT NULL,
  `nombre` varchar(30) NOT NULL,
  `descripcion` varchar(30) NOT NULL,
  `categoria` varchar(20) NOT NULL,
  `material` varchar(20) NOT NULL,
  `precio base` int(200) NOT NULL,
  `cantidad disponible` int(250) NOT NULL,
  `imagen` varchar(250) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `gestion de ventas`
--

CREATE TABLE `gestion de ventas` (
  `id_pedido` int(250) NOT NULL,
  `id_usuario` int(250) NOT NULL,
  `fecha_pedido` varchar(250) NOT NULL,
  `estado` varchar(250) NOT NULL,
  `tipo_pedido` varchar(250) NOT NULL,
  `total` int(250) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `la clave de tu app`
--

CREATE TABLE `la clave de tu app` (
  `id_personalisado` int(250) NOT NULL,
  `id_pedido` int(250) NOT NULL,
  `tipo_joya` varchar(250) NOT NULL,
  `metal_elegido` varchar(250) NOT NULL,
  `piedra_preciosa` varchar(250) NOT NULL,
  `texto_grabado` varchar(250) NOT NULL,
  `medida` int(250) NOT NULL,
  `bocet_del_cliente` varchar(250) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `catalogo`
--
ALTER TABLE `catalogo`
  ADD PRIMARY KEY (`id_producto`);

--
-- Indices de la tabla `gestion de ventas`
--
ALTER TABLE `gestion de ventas`
  ADD PRIMARY KEY (`id_pedido`);

--
-- Indices de la tabla `la clave de tu app`
--
ALTER TABLE `la clave de tu app`
  ADD PRIMARY KEY (`id_personalisado`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
