-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: pharmex
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `sales`
--

DROP TABLE IF EXISTS `sales`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sales` (
  `id` int NOT NULL AUTO_INCREMENT,
  `medicine_id` int NOT NULL,
  `quantity` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `sale_date` datetime DEFAULT CURRENT_TIMESTAMP,
  `customer_name` varchar(150) DEFAULT 'Walk-in Customer',
  `payment_method` varchar(50) DEFAULT 'Cash',
  `sale_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `medicine_id` (`medicine_id`),
  CONSTRAINT `sales_ibfk_1` FOREIGN KEY (`medicine_id`) REFERENCES `medicines` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sales`
--

LOCK TABLES `sales` WRITE;
/*!40000 ALTER TABLE `sales` DISABLE KEYS */;
INSERT INTO `sales` VALUES (1,2,5,2.00,10.00,'2026-08-18 03:09:03','Walk-in Customer','Cash',1787000942883),(2,2,5,2.00,10.00,'2026-08-18 06:06:06','Walk-in Customer','Cash',1787011565954),(3,2,5,2.00,10.00,'2026-08-18 06:06:45','Walk-in Customer','Cash',1787011605122),(4,2,5,2.00,10.00,'2026-08-18 06:27:29','Walk-in Customer','Cash',1787012848796),(5,2,5,2.00,10.00,'2026-08-18 06:27:40','Walk-in Customer','Cash',1787012860299),(6,3,6,8.00,48.00,'2026-08-18 06:30:13','Walk-in Customer','Cash',1787013012802),(7,2,5,2.00,10.00,'2026-08-18 06:36:20','Walk-in Customer','Cash',1787013380349),(8,3,10,8.00,80.00,'2026-08-18 06:36:36','Walk-in Customer','Cash',1787013395821),(9,4,5,2.00,10.00,'2026-08-18 06:36:59','Walk-in Customer','Cash',1787013418877),(10,2,6,2.00,12.00,'2026-08-18 06:45:28','Walk-in Customer','Cash',1787013927991),(11,2,3,2.00,6.00,'2026-08-18 06:51:10','Walk-in Customer','Cash',1787014270243),(12,3,3,8.00,24.00,'2026-08-18 06:51:10','Walk-in Customer','Cash',1787014270243),(13,5,5,9.00,45.00,'2026-08-18 06:54:29','Walk-in Customer','Cash',1787014468937);
/*!40000 ALTER TABLE `sales` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-08-18  7:01:40
