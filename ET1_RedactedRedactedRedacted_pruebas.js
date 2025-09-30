pruebasunitarias_ = 
Array(
/*
Array(Numero Test, Entidad, Campo, Numero Prueba, Valor, Resultado),
*/
//Analysis Preparation

//1
//F
Array(0,'analysis_preparation','id_analysis_preparation',0,'K',false),
Array(1,'analysis_preparation','id_analysis_preparation',1,'0'.repeat(12),false),
Array(2,'analysis_preparation','id_analysis_preparation',2,'',false),
Array(3,'analysis_preparation','id_analysis_preparation',3,'',false),
//T
Array(0,'analysis_preparation','id_analysis_preparation',4,'0',true),
Array(1,'analysis_preparation','id_analysis_preparation',5,'1'.repeat(11),true),
Array(2,'analysis_preparation','id_analysis_preparation',6,'1',true),
Array(3,'analysis_preparation','id_analysis_preparation',7,'12345',true),

//2
//F
Array(4,'analysis_preparation','name_analysis_preparation',8,'A1'.repeat(4),false),
Array(5,'analysis_preparation','name_analysis_preparation',9,'A'.repeat(101),false),
Array(6,'analysis_preparation','name_analysis_preparation',10,'A'.repeat(7),false),
Array(7,'analysis_preparation','name_analysis_preparation',11,'A. F1-',false),
//T
Array(4,'analysis_preparation','name_analysis_preparation',12,'A b c D ',true),
Array(5,'analysis_preparation','name_analysis_preparation',13,'A'.repeat(100),true),
Array(6,'analysis_preparation','name_analysis_preparation',14,'A'.repeat(8),true),
Array(7,'analysis_preparation','name_analysis_preparation',15,'A b c D',true),

//3
//F
Array(8,'analysis_preparation','description_analysis_preparation',16,'A#'.repeat(40),false),
Array(9,'analysis_preparation','description_analysis_preparation',17,'A'.repeat(5001),false),
Array(10,'analysis_preparation','description_analysis_preparation',18,'A'.repeat(79),false),
Array(11,'analysis_preparation','description_analysis_preparation',19,'A.'.repeat(20),false),
//T
Array(8,'analysis_preparation','description_analysis_preparation',20,'A '.repeat(40),true),
Array(9,'analysis_preparation','description_analysis_preparation',21,'A'.repeat(5000),true),
Array(10,'analysis_preparation','description_analysis_preparation',22,'A'.repeat(80),true),
Array(11,'analysis_preparation','description_analysis_preparation',23,'A '.repeat(40),true),

//4
//F
Array(12,'analysis_preparation','bib_analysis_preparation',24,'Áñ3#5.',false),
Array(13,'analysis_preparation','bib_analysis_preparation',25,'A'.repeat(201),false),
Array(14,'analysis_preparation','bib_analysis_preparation',26,'A'.repeat(5),false),
Array(15,'analysis_preparation','bib_analysis_preparation',27,'A1'.repeat(2),false),
//T
Array(12,'analysis_preparation','bib_analysis_preparation',28,'AaÍ Ñ.',true),
Array(13,'analysis_preparation','bib_analysis_preparation',29,'A'.repeat(200),true),
Array(14,'analysis_preparation','bib_analysis_preparation',30,'A'.repeat(6),true),
Array(15,'analysis_preparation','bib_analysis_preparation',31,'AaÍ Ñ.',true),

//5
//F
Array(16,'analysis_preparation','file_analysis_preparation',32,'AaAaAa ',false),
Array(17,'analysis_preparation','file_analysis_preparation',33,'A'.repeat(101),false),
Array(18,'analysis_preparation','file_analysis_preparation',34,'A'.repeat(6),false),
Array(19,'analysis_preparation','file_analysis_preparation',35,'A.1#',false),
//T
Array(16,'analysis_preparation','file_analysis_preparation',36,'AaAaAaa',true),
Array(17,'analysis_preparation','file_analysis_preparation',37,'A'.repeat(100),true),
Array(18,'analysis_preparation','file_analysis_preparation',38,'A'.repeat(7),true),
Array(19,'analysis_preparation','file_analysis_preparation',39,'AaAaAaa',true),

//Project

//1
//F
Array(20,'project','id_project',40,'A',false),
Array(21,'project','id_project',41,'0'.repeat(12),false),
Array(22,'project','id_project',42,'',false),
Array(23,'project','id_project',43,'',false),
//T
Array(20,'project','id_project',44,'1',true),
Array(21,'project','id_project',45,'1'.repeat(11),true),
Array(22,'project','id_project',46,'1',true),
Array(23,'project','id_project',47,'1',true),

//2
//F
Array(24,'project','name_project',48,'. á'.repeat(10),false),
Array(25,'project','name_project',49,'A'.repeat(101),false),
Array(26,'project','name_project',50,'A'.repeat(14),false),
Array(27,'project','name_project',51,'Aá .',false),
//T
Array(24,'project','name_project',52,'A '.repeat(15),true),
Array(25,'project','name_project',53,'A'.repeat(100),true),
Array(26,'project','name_project',54,'A'.repeat(15),true),
Array(27,'project','name_project',55,'A '.repeat(15),true),

//3
//F
Array(28,'project','start_date_project',56,'01-01-2021',false),
Array(29,'project','start_date_project',57,'31/02/2020',false),
Array(30,'project','start_date_project',58,'31-02-2020',false),
//T
Array(28,'project','start_date_project',59,'01/01/2001',true),
Array(29,'project','start_date_project',60,'01/01/2001',true),
Array(30,'project','start_date_project',61,'01/01/2001',true),

//4
Array(31,'project','end_date_project',62,'01-01-2021',false),
Array(32,'project','end_date_project',63,'31/02/2020',false),
Array(33,'project','end_date_project',64,'31-02-2020',false),
//T
Array(31,'project','end_date_project',65,'01/01/2001',true),
Array(32,'project','end_date_project',66,'01/01/2001',true),
Array(33,'project','end_date_project',67,'01/01/2001',true),

//5
//F
Array(34,'project','responsable_project',68,'.'.repeat(6),false),
Array(35,'project','responsable_project',69,'A'.repeat(61),false),
Array(36,'project','responsable_project',70,'A'.repeat(5),false),
Array(37,'project','responsable_project',71,'...',false),
//T
Array(34,'project','responsable_project',72,' ñÁa'.repeat(6),true),
Array(35,'project','responsable_project',73,' '.repeat(100),true),
Array(36,'project','responsable_project',74,' '.repeat(6),true),
Array(37,'project','responsable_project',75,' '.repeat(6),true),

//6
//F
Array(38,'project','organization_project',76,'1.'.repeat(6),false),
Array(39,'project','organization_project',77,' '.repeat(101),false),
Array(40,'project','organization_project',78,' '.repeat(5),false),
Array(41,'project','organization_project',79,'1.',false),
//T
Array(38,'project','organization_project',80,'A ñí A',true),
Array(39,'project','organization_project',81,'A'.repeat(100),true),
Array(40,'project','organization_project',82,'A'.repeat(6),true),
Array(41,'project','organization_project',83,'A ñí A',true),

//7
//F
//Array(42,'project','description_project',84,''.repeat(30),false), //No podemos comprobar que no sea ASCII sin usar no ASCII en el fichero.js
Array(43,'project','description_project',84,' '.repeat(501),false),
Array(43,'project','description_project',85,'A'.repeat(501),false),
Array(44,'project','description_project',86,'A'.repeat(29),false),
Array(45,'project','description_project',87,'A'.repeat(29),false),
//T
Array(42,'project','description_project',88,'A1.-'.repeat(30),true),
Array(43,'project','description_project',89,'A'.repeat(500),true),
Array(44,'project','description_project',90,'A'.repeat(30),true),
Array(45,'project','description_project',91,'A-'.repeat(30),true),

//8
//F
Array(46,'project','file_project',92,'.'.repeat(7),false),
Array(47,'project','file_project',93,'A'.repeat(101),false),
Array(48,'project','file_project',94,'A'.repeat(6),false),
Array(49,'project','file_project',95,'A.',false),
//T
Array(46,'project','file_project',96,'Aa'.repeat(7),true),
Array(47,'project','file_project',97,'A'.repeat(100),true),
Array(48,'project','file_project',98,'A'.repeat(7),true),
Array(49,'project','file_project',99,'Aa'.repeat(7),true),

//9
//F
Array(50,'project','code_project',100,'1'.repeat(6),false),
Array(51,'project','code_project',101,'A'.repeat(51),false),
Array(52,'project','code_project',102,'A'.repeat(5),false),
Array(53,'project','code_project',103,'A1',false),
//T
Array(50,'project','code_project',104,'Aa ñ.Z',true),
Array(51,'project','code_project',105,'A'.repeat(50),true),
Array(52,'project','code_project',106,'A'.repeat(6),true),
Array(53,'project','code_project',107,'Aa ñ.Z',true),

//10
//F
Array(54,'project','acronym_project',108,'Á '.repeat(6),false),
Array(55,'project','acronym_project',109,'A'.repeat(16),false),
Array(56,'project','acronym_project',110,'A'.repeat(5),false),
Array(57,'project','acronym_project',111,'Aá'.repeat(5),false),
//T
Array(54,'project','acronym_project',112,'Añ.aÑ.',true),
Array(55,'project','acronym_project',113,'A'.repeat(15),true),
Array(56,'project','acronym_project',114,'A'.repeat(6),true),
Array(57,'project','acronym_project',115,'Añ.aÑ.',true),

//11
//F
Array(58,'project','id_sampling_methodology',116,'A',false),
Array(59,'project','id_sampling_methodology',117,'1'.repeat(12),false),
Array(60,'project','id_sampling_methodology',118,'',false),
Array(61,'project','id_sampling_methodology',119,'',false),
//T
Array(58,'project','id_sampling_methodology',120,'1',true),
Array(59,'project','id_sampling_methodology',121,'1'.repeat(11),true),
Array(60,'project','id_sampling_methodology',122,'1',true),
Array(61,'project','id_sampling_methodology',123,'1',true)

//Pruebas Adicionales: [Entidad, Nº Campo] (Todas las pruebas por encima de 2 pruebas por test)
);