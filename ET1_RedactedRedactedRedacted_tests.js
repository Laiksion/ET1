def_test= 
Array(
/*
Array(Entidad,Campo,Numero,Descripcion,Resultado,Codigo,Mensaje),
*/
/*Todas los test de false, la descripcion corresponde a lo que no debe cumplir para obtener el false */
//Tabla Analysis Preparation
//1
Array('analysis_preparation','id_analysis_preparation',0,'Solo contiene Digitos ([0-9])',false,'id_analysis_preparation_format_KO','El formato admitido solo acepta digitos [0-9]'),
Array('analysis_preparation','id_analysis_preparation',1,'Tamaño <=11',false,'id_analysis_preparation_length_max_KO','El tamaño maximo admitido es de 11'),
Array('analysis_preparation','id_analysis_preparation',2,'Tamaño >=1',false,'id_analysis_preparation_length_min_KO','El tamaño minimo requerido es de 1'),
Array('analysis_preparation','id_analysis_preparation',3,'Digitos ([0-9]) y Tamaño [1,11]',true,'id_analysis_preparation_OK','¡Exito!'),
//2
Array('analysis_preparation','name_analysis_preparation',4,'Solo contiene caracteres(A-Z,a-z)+espacios',false,'name_analysis_preparation_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z) y espacios [Sin acentos y sin ñ]'),
Array('analysis_preparation','name_analysis_preparation',5,'Tamaño <=100',false,'name_analysis_preparation_length_max_KO','El tamaño maximo admitido es de 100'),
Array('analysis_preparation','name_analysis_preparation',6,'Tamaño >=8',false,'name_analysis_preparation_length_min_KO','El tamaño minimo requerido es de 8'),
Array('analysis_preparation','name_analysis_preparation',7,'Caracteres(A-Z,a-z)+espacios y Tamaño [8,100]',true,'name_analysis_preparation_OK','¡Exito!'),
//3
Array('analysis_preparation','description_analysis_preparation',8,'Solo contiene caracteres(A-Z,a-z)+espacios',false,'description_analysis_preparation_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z) y espacios [Sin acentos y sin ñ]'),
Array('analysis_preparation','description_analysis_preparation',9,'Tamaño <=5000',false,'description_analysis_preparation_length_max_KO','El tamaño maximo admitido es de 5000'),
Array('analysis_preparation','description_analysis_preparation',10,'Tamaño >=80',false,'description_analysis_preparation_length_min_KO','El tamaño minimo requerido es de 80'),
Array('analysis_preparation','description_analysis_preparation',11,'Caracteres(A-Z,a-z)+espacios y Tamaño [80,5000]',true,'description_analysis_preparation_OK','¡Exito!'),
//4
Array('analysis_preparation','bib_analysis_preparation',12,'Solo contiene caracteres(A-Z,a-z)+espacios+ñ+acentos+signospuntuacion',false,'bib_analysis_preparation_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z),espacios,ñ,acentos y signos de puntuación'),
Array('analysis_preparation','bib_analysis_preparation',13,'Tamaño <=200',false,'bib_analysis_preparation_length_max_KO','El tamaño maximo admitido es de 200'),
Array('analysis_preparation','bib_analysis_preparation',14,'Tamaño >=6',false,'bib_analysis_preparation_length_min_KO','El tamaño minimo requerido es de 6'),
Array('analysis_preparation','bib_analysis_preparation',15,'Caracteres(A-Z,a-z)+espacios+ñ+acentos+signospuntuaicion y Tamaño [6,200]',true,'bib_analysis_preparation_OK','¡Exito!'),
//5
Array('analysis_preparation','file_analysis_preparation',16,'Solo contiene caracteres(A-Z,a-z)',false,'file_analysis_preparation_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z) [Sin acentos y sin ñ]'),
Array('analysis_preparation','file_analysis_preparation',17,'Tamaño <=100',false,'file_analysis_preparation_length_max_KO','El tamaño maximo admitido es de 100'),
Array('analysis_preparation','file_analysis_preparation',18,'Tamaño >=7',false,'file_analysis_preparation_length_min_KO','El tamaño minimo requerido es de 7'),
Array('analysis_preparation','file_analysis_preparation',19,'Caracteres(A-Z,a-z) y Tamaño [7,100]',true,'file_analysis_preparation_OK','¡Exito!'),

//Tabla Project
//1
Array('project','id_project',20,'Solo contiene Digitos ([0-9])',false,'id_project_format_KO','El formato admitido solo acepta digitos [0-9]'),
Array('project','id_project',21,'Tamaño <=11',false,'id_project_length_max_KO','El tamaño maximo admitido es de 11'),
Array('project','id_project',22,'Tamaño >=1',false,'id_project_length_min_KO','El tamaño minimo requerido es de 1'),
Array('project','id_project',23,'Digitos ([0-9]) y Tamaño [1,11]',true,'id_project_OK','¡Exito!'),
//2
Array('project','name_project',24,'Solo contiene caracteres(A-Z,a-z)+espacios',false,'name_project_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z) y espacios [Sin acentos y sin ñ]'),
Array('project','name_project',25,'Tamaño <=100',false,'name_project_length_max_KO','El tamaño maximo admitido es de 100'),
Array('project','name_project',26,'Tamaño >=15',false,'name_project_length_min_KO','El tamaño minimo requerido es de 15'),
Array('project','name_project',27,'Caracteres(A-Z,a-z)+espacios y Tamaño [15,100]',true,'name_project_OK','¡Exito!'),
//3
Array('project','start_date_project',28,'Formato dd/mm/aaaa',false,'start_date_project_format_KO','Solo de admite el formato dd/mm/aaaa'),
Array('project','start_date_project',29,'Fecha valida',false,'start_date_project_date_KO','La fecha debe ser valida'),
Array('project','start_date_project',30,'Formato dd/mm/aaaa y Fecha valida',true,'start_date_project_OK','¡Exito!'),
//4
Array('project','end_date_project',31,'Formato dd/mm/aaaa',false,'end_date_project_format_KO','Solo de admite el formato dd/mm/aaaa'),
Array('project','end_date_project',32,'Fecha valida',false,'end_date_project_date_KO','La fecha debe ser valida'),
Array('project','end_date_project',33,'Formato dd/mm/aaaa y Fecha valida',true,'end_date_project_OK','¡Exito!'),
//5
Array('project','responsable_project',34,'Solo contiene caracteres(A-Z,a-z)+espacios+ñ+acentos',false,'responsable_project_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z),espacios,ñ y acentos'),
Array('project','responsable_project',35,'Tamaño <=60',false,'responsable_project_length_max_KO','El tamaño maximo admitido es de 60'),
Array('project','responsable_project',36,'Tamaño >=6',false,'responsable_project_length_min_KO','El tamaño minimo requerido es de 6'),
Array('project','responsable_project',37,'Caracteres(A-Z,a-z)+espacios+ñ+acentos y Tamaño [6,60]',true,'responsable_project_OK','¡Exito!'),
//6
Array('project','organization_project',38,'Solo contiene caracteres(A-Z,a-z)+espacios+ñ+acentos',false,'organization_project_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z),espacios,ñ y acentos'),
Array('project','organization_project',39,'Tamaño <=100',false,'organization_project_length_max_KO','El tamaño maximo admitido es de 100'),
Array('project','organization_project',40,'Tamaño >=6',false,'organization_project_length_min_KO','El tamaño minimo requerido es de 6'),
Array('project','organization_project',41,'Caracteres(A-Z,a-z)+espacios+ñ+acentos y Tamaño [6,100]',true,'organization_project_OK','¡Exito!'),
//7
Array('project','description_project',42,'Solo contiene caracteres ASCII',false,'description_project_format_KO','El formato admitido solo acepta caracteres ASCII'),
Array('project','description_project',43,'Tamaño <=500',false,'description_project_length_max_KO','El tamaño maximo admitido es de 500'),
Array('project','description_project',44,'Tamaño >=30',false,'description_project_length_min_KO','El tamaño minimo requerido es de 30'),
Array('project','description_project',45,'Caracter ASCII y Tamaño [30,500]',true,'description_project_OK','¡Exito!'),
//8
Array('project','file_project',46,'Solo contiene caracteres(A-Z,a-z)',false,'file_project_format-KO','El formato admitido solo acepta caracteres(A-Z,a-z) [Sin acentos y sin ñ]'),
Array('project','file_project',47,'Tamaño <=100',false,'file_project_length_max_KO','El tamaño maximo admitido es de 100'),
Array('project','file_project',48,'Tamaño >=7',false,'file_project_length_min_KO','El tamaño minimo requerido es de 7'),
Array('project','file_project',49,'Caracteres(A-Z,a-z) y Tamaño [7,100]',true,'file_project_OK','¡Exito!'),
//9
Array('project','code_project',50,'Caracteres(A-Z,a-z)+espacios+ñ+signospuntuaicion y Tamaño [6,50]',false,'code_project_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z),espacios,ñ y signos de puntuación'),
Array('project','code_project',51,'Tamaño <=50',false,'code_project_length_max_KO','El tamaño maximo admitido es de 50'),
Array('project','code_project',52,'Tamaño >=6',false,'code_project_length_min_KO','El tamaño minimo requerido es de 6'),
Array('project','code_project',53,'Caracteres(A-Z,a-z)+espacios+ñ+signospuntuaicion y Tamaño [6,50]',true,'code_project_OK','¡Exito!'),
//10
Array('project','acronym_project',54,'Solo contiene caracteres(A-Z,a-z)+ñ+signospuntuaicion',false,'acronym_project_format_KO','El formato admitido solo acepta caracteres(A-Z,a-z),ñ y signos de puntuación'),
Array('project','acronym_project',55,'Tamaño <=15',false,'acronym_project_length_max_KO','El tamaño maximo admitido es de 15'),
Array('project','acronym_project',56,'Tamaño >=6',false,'acronym_project_length_min_KO','El tamaño minimo requerido es de 6'),
Array('project','acronym_project',57,'Caracteres(A-Z,a-z)+ñ+signospuntuaicion y Tamaño [6,15]',true,'acronym_project_OK','¡Exito!'),
//11
Array('project','id_sampling_methodology',58,'Solo contiene Digitos ([0-9])',false,'id_sampling_methodology_format_KO','El formato admitido solo acepta digitos [0-9]'),
Array('project','id_sampling_methodology',59,'Tamaño <=11',false,'id_sampling_methodology_length_max_KO','El tamaño maximo admitido es de 11'),
Array('project','id_sampling_methodology',60,'Tamaño >=1',false,'id_sampling_methodology_length_min_KO','El tamaño minimo requerido es de 1'),
Array('project','id_sampling_methodology',61,'Digitos ([0-9]) y Tamaño [1,11]',true,'id_sampling_methodology_OK','¡Exito!')
);