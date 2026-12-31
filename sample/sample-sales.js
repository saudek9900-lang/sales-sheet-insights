// The same rows as sample-sales.csv, so the page can open without fetching anything.
const SAMPLE_SALES = `Invoice No,Date,Customer,Product,Quantity,Unit Price,Amount
1001,02/10/2025,The Lunch Room,Tea masala 150 g,4,210,840
1001,02/10/2025,The Lunch Room,Cloves 100 g,3,260,780
1002,05/10/2025,Kiran P.,Tea masala 150 g,1,210,210
1003,05/10/2025,Sameer N.,Cardamom 100 g,1,420,420
1004,05/10/2025,Sunday Bakehouse,Cinnamon sticks 100 g,2,160,320
1004,05/10/2025,Sunday Bakehouse,Black pepper 250 g,2,310,620
1004,05/10/2025,Sunday Bakehouse,Cardamom 100 g,4,420,1680
1005,06/10/2025,Divya P.,Black pepper 250 g,2,310,620
1005,06/10/2025,Divya P.,Cardamom 100 g,1,420,420
1006,07/10/2025,,Cinnamon sticks 100 g,1,160,160
1007,09/10/2025,Paper Boat Cafe,Garam masala 200 g,3,240,720
1008,10/10/2025,Little Oven Bakery,Turmeric 500 g,3,180,540
1008,10/10/2025,Little Oven Bakery,Cardamom 100 g,3,420,1260
1009,11/10/2025,Asha S.,Black pepper 250 g,2,310,620
1010,13/10/2025,Joseph M.,Garam masala 200 g,1,240,240
1010,13/10/2025,Joseph M.,Black pepper 250 g,1,310,310
1011,15/10/2025,Nisha K.,Cinnamon sticks 100 g,2,160,320
1011,15/10/2025,Nisha K.,Turmeric 500 g,1,180,180
1012,15/10/2025,Sunday Bakehouse,Cloves 100 g,7,260,1820
1012,15/10/2025,Sunday Bakehouse,Turmeric 500 g,3,180,540
1013,17/10/2025,Leena S.,Cardamom 100 g,1,420,420
1013,17/10/2025,Leena S.,Turmeric 500 g,1,180,180
1014,18/10/2025,Priya N.,Black pepper 250 g,2,310,620
1014,18/10/2025,Priya N.,Tea masala 150 g,2,210,420
1015,18/10/2025,The Lunch Room,Tea masala 150 g,3,210,630
1016,18/10/2025,Tom M.,Cinnamon sticks 100 g,1,160,160
1016,18/10/2025,Tom M.,Cardamom 100 g,2,420,840
1017,19/10/2025,Asha V.,Garam masala 200 g,2,240,480
1017,19/10/2025,Asha V.,Cardamom 100 g,2,420,840
1018,19/10/2025,Rain Tree Restaurant,"Gift box, 6 spices",5,890,4450
1018,19/10/2025,Rain Tree Restaurant,Cardamom 100 g,4,420,1680
1019,20/10/2025,Six Spoons,Tea masala 150 g,7,210,1470
1019,20/10/2025,Six Spoons,Cinnamon sticks 100 g,4,160,640
1020,21/10/2025,Imran V.,Tea masala 150 g,2,210,420
1021,21/10/2025,Little Oven Bakery,Cinnamon sticks 100 g,6,160,960
1022,22/10/2025,Sameer P.,Turmeric 500 g,1,180,180
1022,22/10/2025,Sameer P.,Black pepper 250 g,1,310,310
1023,24/10/2025,Corner Table,Cardamom 100 g,5,420,2100
1023,24/10/2025,Corner Table,Cinnamon sticks 100 g,2,160,320
1024,24/10/2025,Sameer R.,Tea masala 150 g,2,210,420
1024,24/10/2025,Sameer R.,Cloves 100 g,2,260,520
1024,24/10/2025,Sameer R.,Black pepper 250 g,2,310,620
1025,24/10/2025,Tara T.,Garam masala 200 g,2,240,480
1025,24/10/2025,Tara T.,Cardamom 100 g,2,420,840
1025,24/10/2025,Tara T.,Turmeric 500 g,2,180,360
1026,25/10/2025,Tom K.,Cardamom 100 g,1,420,420
1027,27/10/2025,Paper Boat Cafe,Tea masala 150 g,6,210,1260
1027,27/10/2025,Paper Boat Cafe,Cardamom 100 g,7,420,2940
1028,29/10/2025,Dev R.,Cloves 100 g,1,260,260
1029,29/10/2025,Divya P.,Cardamom 100 g,2,420,840
1029,29/10/2025,Divya P.,Garam masala 200 g,1,240,240
1030,29/10/2025,Six Spoons,Cloves 100 g,2,260,520
1030,29/10/2025,Six Spoons,Garam masala 200 g,2,240,480
1030,29/10/2025,Six Spoons,Black pepper 250 g,3,310,930
1031,31/10/2025,Little Oven Bakery,Cardamom 100 g,7,420,2940
1031,31/10/2025,Little Oven Bakery,Garam masala 200 g,4,240,960
1031,31/10/2025,Little Oven Bakery,Cinnamon sticks 100 g,4,160,640
1032,31/10/2025,Vivek R.,Turmeric 500 g,1,180,180
1033,01/11/2025,Anjali S.,Cardamom 100 g,2,420,840
1033,01/11/2025,Anjali S.,Turmeric 500 g,2,180,360
1034,02/11/2025,Arjun M.,Cinnamon sticks 100 g,1,160,160
1035,02/11/2025,Asha S.,Cinnamon sticks 100 g,1,160,160
1035,02/11/2025,Asha S.,Garam masala 200 g,1,240,240
1036,02/11/2025,Corner Table,Black pepper 250 g,6,310,1860
1036,02/11/2025,Corner Table,Garam masala 200 g,2,240,480
1037,02/11/2025,Fathima M.,Black pepper 250 g,2,310,620
1038,03/11/2025,Rahul P.,Black pepper 250 g,2,310,620
1038,03/11/2025,Rahul P.,Garam masala 200 g,1,240,240
1039,03/11/2025,Sunday Bakehouse,Cardamom 100 g,4,420,1680
1040,03/11/2025,Tara R.,Cardamom 100 g,1,420,420
1040,03/11/2025,Tara R.,Garam masala 200 g,2,240,480
1040,03/11/2025,Tara R.,Turmeric 500 g,1,180,180
1041,04/11/2025,Tara N.,Cardamom 100 g,2,420,840
1042,05/11/2025,Hiba V.,"Gift box, 6 spices",1,890,890
1042,05/11/2025,Hiba V.,Turmeric 500 g,2,180,360
1043,06/11/2025,Old Pier Diner,Tea masala 150 g,2,210,420
1043,06/11/2025,Old Pier Diner,Cinnamon sticks 100 g,6,160,960
1043,06/11/2025,Old Pier Diner,Cardamom 100 g,3,420,1260
1044,07/11/2025,Six Spoons,Cardamom 100 g,3,420,1260
1044,07/11/2025,Six Spoons,Tea masala 150 g,4,210,840
1045,08/11/2025,Paper Boat Cafe,Garam masala 200 g,4,240,960
1045,08/11/2025,Paper Boat Cafe,Black pepper 250 g,5,310,1550
1045,08/11/2025,Paper Boat Cafe,Tea masala 150 g,3,210,630
1046,08/11/2025,Tidewater Kitchen,Garam masala 200 g,7,240,1680
1046,08/11/2025,Tidewater Kitchen,Tea masala 150 g,4,210,840
1047,09/11/2025,Rain Tree Restaurant,Tea masala 150 g,7,210,1470
1047,09/11/2025,Rain Tree Restaurant,Black pepper 250 g,6,310,1860
1048,09/11/2025,Tara S.,Black pepper 250 g,2,310,620
1048,09/11/2025,Tara S.,Tea masala 150 g,1,210,210
1049,10/11/2025,Sameer V.,Cinnamon sticks 100 g,2,160,320
1050,12/11/2025,Blue Lamp Cafe,Tea masala 150 g,3,210,630
1051,12/11/2025,Corner Table,Black pepper 250 g,7,310,2170
1052,12/11/2025,Leena S.,Turmeric 500 g,1,180,180
1053,13/11/2025,Sameer N.,Cinnamon sticks 100 g,1,160,160
1054,13/11/2025,Tara T.,Cloves 100 g,2,260,520
1054,13/11/2025,Tara T.,Garam masala 200 g,1,240,240
1055,13/11/2025,The Lunch Room,"Gift box, 6 spices",7,890,6230
1055,13/11/2025,The Lunch Room,Turmeric 500 g,6,180,1080
1056,13/11/2025,Tom M.,Cinnamon sticks 100 g,1,160,160
1056,13/11/2025,Tom M.,Garam masala 200 g,1,240,240
1057,14/11/2025,Little Oven Bakery,"Gift box, 6 spices",7,890,6230
1058,15/11/2025,Kiran P.,Cinnamon sticks 100 g,2,160,320
1059,15/11/2025,Naveen N.,Cardamom 100 g,1,420,420
1060,15/11/2025,Sunday Bakehouse,Garam masala 200 g,5,240,1200
1060,15/11/2025,Sunday Bakehouse,Turmeric 500 g,5,180,900
1060,15/11/2025,Sunday Bakehouse,Tea masala 150 g,4,210,840
1061,19/11/2025,Fathima K.,Tea masala 150 g,2,210,420
1061,19/11/2025,Fathima K.,Cinnamon sticks 100 g,1,160,160
1062,20/11/2025,Asha P.,Black pepper 250 g,2,310,620
1062,20/11/2025,Asha P.,Garam masala 200 g,1,240,240
1063,21/11/2025,Divya P.,Garam masala 200 g,1,240,240
1063,21/11/2025,Divya P.,Tea masala 150 g,2,210,420
1063,21/11/2025,Divya P.,Black pepper 250 g,2,310,620
1064,21/11/2025,Joseph M.,Tea masala 150 g,2,210,420
1065,21/11/2025,Nisha K.,Tea masala 150 g,1,210,210
1065,21/11/2025,Nisha K.,Turmeric 500 g,1,180,180
1066,22/11/2025,Blue Lamp Cafe,Tea masala 150 g,2,210,420
1066,22/11/2025,Blue Lamp Cafe,Black pepper 250 g,3,310,930
1067,22/11/2025,Meera R.,Black pepper 250 g,2,310,620
1068,22/11/2025,Nisha T.,Black pepper 250 g,2,310,620
1068,22/11/2025,Nisha T.,Tea masala 150 g,1,210,210
1068,22/11/2025,Nisha T.,Cloves 100 g,2,260,520
1069,22/11/2025,Priya N.,Tea masala 150 g,2,210,420
1069,22/11/2025,Priya N.,Garam masala 200 g,2,240,480
1069,22/11/2025,Priya N.,Black pepper 250 g,1,310,310
1070,22/11/2025,Six Spoons,Garam masala 200 g,7,240,1680
1070,22/11/2025,Six Spoons,Turmeric 500 g,4,180,720
1070,22/11/2025,Six Spoons,Cardamom 100 g,5,420,2100
1071,23/11/2025,Corner Table,Tea masala 150 g,7,210,1470
1071,23/11/2025,Corner Table,Garam masala 200 g,3,240,720
1072,23/11/2025,Tidewater Kitchen,Cardamom 100 g,6,420,2520
1073,24/11/2025,Asha S.,Cardamom 100 g,1,420,420
1073,24/11/2025,Asha S.,Garam masala 200 g,1,240,240
1074,24/11/2025,Tara S.,"Gift box, 6 spices",2,890,1780
1074,24/11/2025,Tara S.,Cardamom 100 g,2,420,840
1074,24/11/2025,Tara S.,Tea masala 150 g,2,210,420
1075,24/11/2025,Vivek R.,Garam masala 200 g,1,240,240
1076,25/11/2025,,Cinnamon sticks 100 g,1,160,160
1077,25/11/2025,Little Oven Bakery,Tea masala 150 g,2,210,420
1077,25/11/2025,Little Oven Bakery,Cloves 100 g,7,260,1820
1078,25/11/2025,Paper Boat Cafe,Black pepper 250 g,4,310,1240
1079,26/11/2025,Reena R.,Cardamom 100 g,1,420,420
1080,27/11/2025,Joseph T.,Black pepper 250 g,1,310,310
1080,27/11/2025,Joseph T.,Cloves 100 g,1,260,260
1081,28/11/2025,Asha V.,Cloves 100 g,1,260,260
1082,28/11/2025,Sunday Bakehouse,Turmeric 500 g,3,180,540
1082,28/11/2025,Sunday Bakehouse,Cardamom 100 g,2,420,840
1082,28/11/2025,Sunday Bakehouse,Garam masala 200 g,7,240,1680
1083,28/11/2025,The Lunch Room,Black pepper 250 g,3,310,930
1084,29/11/2025,Old Pier Diner,Cinnamon sticks 100 g,2,160,320
1085,01/12/2025,Hiba V.,Tea masala 150 g,2,210,420
1085,01/12/2025,Hiba V.,Black pepper 250 g,1,310,310
1086,03/12/2025,Blue Lamp Cafe,Cinnamon sticks 100 g,4,160,640
1086,03/12/2025,Blue Lamp Cafe,Cloves 100 g,3,260,780
1086,03/12/2025,Blue Lamp Cafe,Garam masala 200 g,7,240,1680
1087,03/12/2025,Naveen N.,Turmeric 500 g,2,180,360
1087,03/12/2025,Naveen N.,Cardamom 100 g,2,420,840
1087,03/12/2025,Naveen N.,Black pepper 250 g,2,310,620
1088,03/12/2025,Six Spoons,Black pepper 250 g,7,310,2170
1088,03/12/2025,Six Spoons,Cardamom 100 g,3,420,1260
1089,04/12/2025,Sameer R.,"Gift box, 6 spices",2,890,1780
1090,04/12/2025,Sameer V.,Black pepper 250 g,2,310,620
1090,04/12/2025,Sameer V.,Tea masala 150 g,2,210,420
1090,04/12/2025,Sameer V.,Cinnamon sticks 100 g,2,160,320
1091,04/12/2025,Tara N.,Cinnamon sticks 100 g,2,160,320
1091,04/12/2025,Tara N.,Cardamom 100 g,1,420,420
1092,04/12/2025,Tara T.,Cloves 100 g,2,260,520
1092,04/12/2025,Tara T.,Cinnamon sticks 100 g,2,160,320
1093,04/12/2025,Zara T.,"Gift box, 6 spices",1,890,890
1094,05/12/2025,Anjali S.,Turmeric 500 g,2,180,360
1094,05/12/2025,Anjali S.,Cardamom 100 g,2,420,840
1095,05/12/2025,Corner Table,Black pepper 250 g,2,310,620
1095,05/12/2025,Corner Table,Garam masala 200 g,7,240,1680
1096,05/12/2025,Imran V.,Cardamom 100 g,1,420,420
1096,05/12/2025,Imran V.,Garam masala 200 g,1,240,240
1097,05/12/2025,Tom K.,Tea masala 150 g,2,210,420
1098,06/12/2025,Rain Tree Restaurant,Tea masala 150 g,3,210,630
1099,07/12/2025,Hiba S.,Cloves 100 g,1,260,260
1099,07/12/2025,Hiba S.,Garam masala 200 g,2,240,480
1099,07/12/2025,Hiba S.,Cardamom 100 g,2,420,840
1100,07/12/2025,Kiran V.,Cinnamon sticks 100 g,2,160,320
1101,07/12/2025,Sameer N.,Turmeric 500 g,2,180,360
1101,07/12/2025,Sameer N.,Tea masala 150 g,1,210,210
1102,08/12/2025,Kiran P.,Turmeric 500 g,1,180,180
1103,11/12/2025,Little Oven Bakery,Cardamom 100 g,4,420,1680
1103,11/12/2025,Little Oven Bakery,Turmeric 500 g,6,180,1080
1104,12/12/2025,Blue Lamp Cafe,"Gift box, 6 spices",3,890,2670
1104,12/12/2025,Blue Lamp Cafe,Garam masala 200 g,2,240,480
1105,12/12/2025,Leena S.,Tea masala 150 g,2,210,420
1105,12/12/2025,Leena S.,Turmeric 500 g,2,180,360
1106,12/12/2025,Old Pier Diner,Garam masala 200 g,3,240,720
1106,12/12/2025,Old Pier Diner,Cardamom 100 g,5,420,2100
1107,12/12/2025,Tom M.,Cinnamon sticks 100 g,2,160,320
1108,13/12/2025,Fathima K.,Cardamom 100 g,1,420,420
1108,13/12/2025,Fathima K.,Tea masala 150 g,2,210,420
1109,13/12/2025,Rahul P.,Cardamom 100 g,1,420,420
1109,13/12/2025,Rahul P.,Turmeric 500 g,1,180,180
1110,13/12/2025,Sunday Bakehouse,Tea masala 150 g,7,210,1470
1111,14/12/2025,Corner Table,"Gift box, 6 spices",2,890,1780
1111,14/12/2025,Corner Table,Turmeric 500 g,2,180,360
1112,14/12/2025,Nisha T.,Turmeric 500 g,2,180,360
1113,17/12/2025,Divya P.,Tea masala 150 g,2,210,420
1113,17/12/2025,Divya P.,Cloves 100 g,2,260,520
1114,17/12/2025,Paper Boat Cafe,Cinnamon sticks 100 g,3,160,480
1115,17/12/2025,Six Spoons,"Gift box, 6 spices",5,890,4450
1115,17/12/2025,Six Spoons,Cardamom 100 g,2,420,840
1115,17/12/2025,Six Spoons,Turmeric 500 g,4,180,720
1116,18/12/2025,Fathima M.,Black pepper 250 g,1,310,310
1116,18/12/2025,Fathima M.,Garam masala 200 g,2,240,480
1117,18/12/2025,Priya N.,Cinnamon sticks 100 g,1,160,160
1117,18/12/2025,Priya N.,Black pepper 250 g,2,310,620
1118,19/12/2025,Joseph M.,Garam masala 200 g,2,240,480
1119,19/12/2025,Naveen N.,"Gift box, 6 spices",1,890,890
1119,19/12/2025,Naveen N.,Turmeric 500 g,2,180,360
1120,20/12/2025,Hiba V.,Cardamom 100 g,1,420,420
1120,20/12/2025,Hiba V.,Black pepper 250 g,1,310,310
1121,20/12/2025,Tara T.,"Gift box, 6 spices",2,890,1780
1121,20/12/2025,Tara T.,Garam masala 200 g,1,240,240
1122,22/12/2025,Blue Lamp Cafe,Black pepper 250 g,6,310,1860
1122,22/12/2025,Blue Lamp Cafe,"Gift box, 6 spices",4,890,3560
1123,22/12/2025,Little Oven Bakery,"Gift box, 6 spices",5,890,4450
1123,22/12/2025,Little Oven Bakery,Garam masala 200 g,5,240,1200
1123,22/12/2025,Little Oven Bakery,Cardamom 100 g,2,420,840
1124,22/12/2025,Meera R.,Cinnamon sticks 100 g,1,160,160
1125,22/12/2025,The Lunch Room,Black pepper 250 g,7,310,2170
1125,22/12/2025,The Lunch Room,Cardamom 100 g,2,420,840
1125,22/12/2025,The Lunch Room,Garam masala 200 g,6,240,1440
1126,23/12/2025,Sunday Bakehouse,Tea masala 150 g,2,210,420
1127,24/12/2025,Tidewater Kitchen,Garam masala 200 g,6,240,1440
1127,24/12/2025,Tidewater Kitchen,Cloves 100 g,7,260,1820
1127,24/12/2025,Tidewater Kitchen,Black pepper 250 g,7,310,2170
1128,26/12/2025,Rain Tree Restaurant,Black pepper 250 g,4,310,1240
1128,26/12/2025,Rain Tree Restaurant,"Gift box, 6 spices",7,890,6230
1129,26/12/2025,Tara R.,"Gift box, 6 spices",1,890,890
1129,26/12/2025,Tara R.,Black pepper 250 g,2,310,620
1130,27/12/2025,Arjun M.,Black pepper 250 g,1,310,310
1131,27/12/2025,Leena K.,Garam masala 200 g,1,240,240
1131,27/12/2025,Leena K.,Turmeric 500 g,1,180,180
1132,27/12/2025,Reena R.,"Gift box, 6 spices",2,890,1780
1132,27/12/2025,Reena R.,Turmeric 500 g,2,180,360
1133,27/12/2025,Six Spoons,Cinnamon sticks 100 g,2,160,320
1133,27/12/2025,Six Spoons,"Gift box, 6 spices",5,890,4450
1134,28/12/2025,Sameer R.,Black pepper 250 g,2,310,620
1134,28/12/2025,Sameer R.,Garam masala 200 g,2,240,480
1135,28/12/2025,Tara S.,Cinnamon sticks 100 g,1,160,160
1135,28/12/2025,Tara S.,Garam masala 200 g,2,240,480
1136,29/12/2025,Corner Table,"Gift box, 6 spices",6,890,5340
1136,29/12/2025,Corner Table,Black pepper 250 g,2,310,620
1137,29/12/2025,Old Pier Diner,Tea masala 150 g,3,210,630
1137,29/12/2025,Old Pier Diner,Black pepper 250 g,2,310,620
1138,29/12/2025,Paper Boat Cafe,Tea masala 150 g,5,210,1050
1138,29/12/2025,Paper Boat Cafe,"Gift box, 6 spices",4,890,3560
1138,29/12/2025,Paper Boat Cafe,Cardamom 100 g,3,420,1260
1139,30/12/2025,Hiba S.,Garam masala 200 g,1,240,240
1140,30/12/2025,Imran R.,"Gift box, 6 spices",1,890,890
1140,30/12/2025,Imran R.,Black pepper 250 g,1,310,310
1141,30/12/2025,Kiran V.,Cinnamon sticks 100 g,1,160,160
1141,30/12/2025,Kiran V.,Cardamom 100 g,2,420,840
1141,30/12/2025,Kiran V.,Turmeric 500 g,1,180,180
1142,31/12/2025,Asha P.,Cinnamon sticks 100 g,2,160,320
1143,31/12/2025,Asha V.,"Gift box, 6 spices",1,890,890
1143,31/12/2025,Asha V.,Tea masala 150 g,1,210,210
1144,31/12/2025,Joseph T.,Tea masala 150 g,2,210,420
1144,31/12/2025,Joseph T.,Cinnamon sticks 100 g,1,160,160
1145,31/12/2025,Manoj K.,Garam masala 200 g,2,240,480
1145,31/12/2025,Manoj K.,"Gift box, 6 spices",1,890,890
1146,01/01/2026,Anjali S.,Garam masala 200 g,1,240,240
1146,01/01/2026,Anjali S.,Turmeric 500 g,2,180,360
1147,02/01/2026,Leena S.,Cardamom 100 g,2,420,840
1147,02/01/2026,Leena S.,Black pepper 250 g,2,310,620
1148,02/01/2026,Little Oven Bakery,Turmeric 500 g,5,180,900
1149,02/01/2026,Nisha T.,Cinnamon sticks 100 g,2,160,320
1149,02/01/2026,Nisha T.,Turmeric 500 g,1,180,180
1150,03/01/2026,Imran V.,Garam masala 200 g,1,240,240
1150,03/01/2026,Imran V.,Black pepper 250 g,1,310,310
1150,03/01/2026,Imran V.,Cardamom 100 g,1,420,420
1151,04/01/2026,Sameer N.,Cinnamon sticks 100 g,2,160,320
1151,04/01/2026,Sameer N.,Garam masala 200 g,1,240,240
1151,04/01/2026,Sameer N.,Tea masala 150 g,2,210,420
1152,06/01/2026,Sunday Bakehouse,Turmeric 500 g,4,180,720
1153,06/01/2026,Tara T.,Black pepper 250 g,2,310,620
1154,06/01/2026,Tidewater Kitchen,Cloves 100 g,3,260,780
1154,06/01/2026,Tidewater Kitchen,Cardamom 100 g,7,420,2940
1154,06/01/2026,Tidewater Kitchen,"Gift box, 6 spices",5,890,4450
1155,07/01/2026,Fathima S.,Turmeric 500 g,1,180,180
1155,07/01/2026,Fathima S.,Garam masala 200 g,1,240,240
1156,07/01/2026,Tom M.,Tea masala 150 g,1,210,210
1156,07/01/2026,Tom M.,Cloves 100 g,2,260,520
1156,07/01/2026,Tom M.,Cinnamon sticks 100 g,2,160,320
1157,08/01/2026,Asha S.,Cardamom 100 g,1,420,420
1157,08/01/2026,Asha S.,Turmeric 500 g,1,180,180
1158,08/01/2026,Blue Lamp Cafe,Cinnamon sticks 100 g,7,160,1120
1159,09/01/2026,Vivek R.,Garam masala 200 g,2,240,480
1160,10/01/2026,,Cinnamon sticks 100 g,1,160,160
1161,10/01/2026,Paper Boat Cafe,Cardamom 100 g,3,420,1260
1162,10/01/2026,Six Spoons,Tea masala 150 g,5,210,1050
1162,10/01/2026,Six Spoons,Turmeric 500 g,7,180,1260
1162,10/01/2026,Six Spoons,"Gift box, 6 spices",4,890,3560
1163,11/01/2026,Corner Table,Cardamom 100 g,3,420,1260
1164,12/01/2026,Rain Tree Restaurant,Tea masala 150 g,5,210,1050
1164,12/01/2026,Rain Tree Restaurant,Garam masala 200 g,5,240,1200
1164,12/01/2026,Rain Tree Restaurant,Cinnamon sticks 100 g,7,160,1120
1165,14/01/2026,Fathima M.,Cardamom 100 g,2,420,840
1166,14/01/2026,Tom K.,Tea masala 150 g,1,210,210
1166,14/01/2026,Tom K.,Cinnamon sticks 100 g,2,160,320
1166,14/01/2026,Tom K.,Black pepper 250 g,2,310,620
1167,15/01/2026,Little Oven Bakery,Cloves 100 g,3,260,780
1167,15/01/2026,Little Oven Bakery,Garam masala 200 g,5,240,1200
1168,15/01/2026,Old Pier Diner,Turmeric 500 g,6,180,1080
1168,15/01/2026,Old Pier Diner,Tea masala 150 g,2,210,420
1168,15/01/2026,Old Pier Diner,"Gift box, 6 spices",2,890,1780
1169,15/01/2026,Sameer V.,Turmeric 500 g,1,180,180
1169,15/01/2026,Sameer V.,Garam masala 200 g,1,240,240
1170,16/01/2026,Arjun K.,Tea masala 150 g,2,210,420
1170,16/01/2026,Arjun K.,Cardamom 100 g,1,420,420
1171,18/01/2026,Rahul P.,Tea masala 150 g,2,210,420
1172,18/01/2026,The Lunch Room,Garam masala 200 g,7,240,1680
1172,18/01/2026,The Lunch Room,Cardamom 100 g,2,420,840
1173,19/01/2026,Divya P.,Cinnamon sticks 100 g,2,160,320
1173,19/01/2026,Divya P.,Garam masala 200 g,2,240,480
1174,20/01/2026,Blue Lamp Cafe,Black pepper 250 g,2,310,620
1174,20/01/2026,Blue Lamp Cafe,Cardamom 100 g,4,420,1680
1175,20/01/2026,Leena K.,Turmeric 500 g,1,180,180
1176,20/01/2026,Nisha T.,Garam masala 200 g,1,240,240
1177,21/01/2026,Tidewater Kitchen,Cardamom 100 g,4,420,1680
1177,21/01/2026,Tidewater Kitchen,Turmeric 500 g,6,180,1080
1178,22/01/2026,Hiba S.,Garam masala 200 g,1,240,240
1178,22/01/2026,Hiba S.,Black pepper 250 g,1,310,310
1178,22/01/2026,Hiba S.,Turmeric 500 g,1,180,180
1179,22/01/2026,Vivek N.,Garam masala 200 g,1,240,240
1179,22/01/2026,Vivek N.,Turmeric 500 g,1,180,180
1180,23/01/2026,Leena S.,Turmeric 500 g,1,180,180
1180,23/01/2026,Leena S.,Garam masala 200 g,2,240,480
1181,23/01/2026,Nisha K.,Tea masala 150 g,1,210,210
1182,24/01/2026,Joseph T.,Cinnamon sticks 100 g,2,160,320
1182,24/01/2026,Joseph T.,Black pepper 250 g,1,310,310
1183,24/01/2026,Naveen N.,Cinnamon sticks 100 g,2,160,320
1184,24/01/2026,Six Spoons,Cardamom 100 g,2,420,840
1184,24/01/2026,Six Spoons,Garam masala 200 g,5,240,1200
1185,24/01/2026,Tara N.,Garam masala 200 g,1,240,240
1186,25/01/2026,Corner Table,Garam masala 200 g,7,240,1680
1186,25/01/2026,Corner Table,Cinnamon sticks 100 g,3,160,480
1187,25/01/2026,Sunday Bakehouse,Black pepper 250 g,2,310,620
1187,25/01/2026,Sunday Bakehouse,Cloves 100 g,6,260,1560
1188,26/01/2026,Kiran P.,Cardamom 100 g,2,420,840
1189,26/01/2026,Rain Tree Restaurant,Garam masala 200 g,6,240,1440
1189,26/01/2026,Rain Tree Restaurant,Cloves 100 g,2,260,520
1189,26/01/2026,Rain Tree Restaurant,Turmeric 500 g,4,180,720
1190,27/01/2026,Joseph M.,Cloves 100 g,1,260,260
1191,27/01/2026,Kiran V.,Cardamom 100 g,2,420,840
1192,27/01/2026,Paper Boat Cafe,Garam masala 200 g,2,240,480
1192,27/01/2026,Paper Boat Cafe,Cinnamon sticks 100 g,3,160,480
1192,27/01/2026,Paper Boat Cafe,Turmeric 500 g,6,180,1080
1193,28/01/2026,Tara S.,Garam masala 200 g,1,240,240
1194,28/01/2026,Tom M.,Tea masala 150 g,2,210,420
1195,29/01/2026,Little Oven Bakery,Cinnamon sticks 100 g,3,160,480
1196,30/01/2026,Fathima K.,Cinnamon sticks 100 g,2,160,320
1197,30/01/2026,Priya N.,Turmeric 500 g,2,180,360
1198,31/01/2026,Asha V.,Cloves 100 g,1,260,260
1198,31/01/2026,Asha V.,Tea masala 150 g,1,210,210
1199,31/01/2026,Nisha V.,Black pepper 250 g,2,310,620
1200,01/02/2026,Anjali S.,Turmeric 500 g,1,180,180
1200,01/02/2026,Anjali S.,Cardamom 100 g,2,420,840
1200,01/02/2026,Anjali S.,Cloves 100 g,1,260,260
1201,02/02/2026,Blue Lamp Cafe,Turmeric 500 g,2,180,360
1202,02/02/2026,Sameer N.,Tea masala 150 g,2,210,420
1203,03/02/2026,Asha P.,Cinnamon sticks 100 g,2,160,320
1204,03/02/2026,Hiba V.,Turmeric 500 g,1,180,180
1205,03/02/2026,Six Spoons,Cinnamon sticks 100 g,3,160,480
1205,03/02/2026,Six Spoons,Turmeric 500 g,3,180,540
1206,03/02/2026,Zara T.,Turmeric 500 g,1,180,180
1206,03/02/2026,Zara T.,Black pepper 250 g,1,310,310
1207,04/02/2026,Sameer R.,Cardamom 100 g,1,420,420
1207,04/02/2026,Sameer R.,Turmeric 500 g,1,180,180
1208,05/02/2026,Imran V.,Garam masala 200 g,2,240,480
1208,05/02/2026,Imran V.,Cardamom 100 g,2,420,840
1208,05/02/2026,Imran V.,Cloves 100 g,2,260,520
1209,06/02/2026,Reena R.,Cinnamon sticks 100 g,2,160,320
1210,07/02/2026,Old Pier Diner,Black pepper 250 g,5,310,1550
1210,07/02/2026,Old Pier Diner,Garam masala 200 g,4,240,960
1210,07/02/2026,Old Pier Diner,Turmeric 500 g,6,180,1080
1211,07/02/2026,Sunday Bakehouse,Cardamom 100 g,4,420,1680
1211,07/02/2026,Sunday Bakehouse,Tea masala 150 g,7,210,1470
1212,07/02/2026,Tom K.,Turmeric 500 g,1,180,180
1213,08/02/2026,Asha S.,Cinnamon sticks 100 g,1,160,160
1214,08/02/2026,Nisha T.,Cinnamon sticks 100 g,2,160,320
1215,09/02/2026,Fathima M.,Cardamom 100 g,1,420,420
1216,09/02/2026,Tidewater Kitchen,Cloves 100 g,3,260,780
1216,09/02/2026,Tidewater Kitchen,Garam masala 200 g,2,240,480
1216,09/02/2026,Tidewater Kitchen,Tea masala 150 g,6,210,1260
1217,11/02/2026,Corner Table,Cloves 100 g,2,260,520
1218,11/02/2026,Paper Boat Cafe,Cardamom 100 g,5,420,2100
1219,11/02/2026,The Lunch Room,Cinnamon sticks 100 g,5,160,800
1219,11/02/2026,The Lunch Room,Garam masala 200 g,4,240,960
1220,12/02/2026,Tom M.,Cloves 100 g,2,260,520
1220,12/02/2026,Tom M.,Garam masala 200 g,1,240,240
1221,13/02/2026,Blue Lamp Cafe,Cardamom 100 g,3,420,1260
1221,13/02/2026,Blue Lamp Cafe,Black pepper 250 g,2,310,620
1221,13/02/2026,Blue Lamp Cafe,Cloves 100 g,5,260,1300
1222,14/02/2026,Hiba S.,Cardamom 100 g,2,420,840
1223,14/02/2026,Tara R.,Cardamom 100 g,2,420,840
1223,14/02/2026,Tara R.,Cinnamon sticks 100 g,1,160,160
1223,14/02/2026,Tara R.,Garam masala 200 g,1,240,240
1224,15/02/2026,Arjun M.,Cloves 100 g,2,260,520
1225,15/02/2026,Leena K.,Garam masala 200 g,1,240,240
1225,15/02/2026,Leena K.,Black pepper 250 g,1,310,310
1226,15/02/2026,Six Spoons,Cinnamon sticks 100 g,6,160,960
1226,15/02/2026,Six Spoons,Tea masala 150 g,6,210,1260
1227,16/02/2026,Little Oven Bakery,Garam masala 200 g,4,240,960
1228,16/02/2026,Rain Tree Restaurant,Garam masala 200 g,4,240,960
1228,16/02/2026,Rain Tree Restaurant,Cardamom 100 g,6,420,2520
1228,16/02/2026,Rain Tree Restaurant,Black pepper 250 g,3,310,930
1229,16/02/2026,Tara S.,Cardamom 100 g,1,420,420
1229,16/02/2026,Tara S.,Tea masala 150 g,2,210,420
1230,17/02/2026,Old Pier Diner,Tea masala 150 g,5,210,1050
1230,17/02/2026,Old Pier Diner,Black pepper 250 g,6,310,1860
1230,17/02/2026,Old Pier Diner,Turmeric 500 g,3,180,540
1231,18/02/2026,Meera R.,Black pepper 250 g,2,310,620
1232,18/02/2026,Naveen N.,Tea masala 150 g,1,210,210
1232,18/02/2026,Naveen N.,Black pepper 250 g,1,310,310
1233,19/02/2026,Manoj K.,Black pepper 250 g,1,310,310
1233,19/02/2026,Manoj K.,Turmeric 500 g,2,180,360
1233,19/02/2026,Manoj K.,Cardamom 100 g,1,420,420
1234,19/02/2026,Rahul P.,Cardamom 100 g,2,420,840
1234,19/02/2026,Rahul P.,Turmeric 500 g,2,180,360
1235,20/02/2026,Leena S.,Black pepper 250 g,2,310,620
1236,22/02/2026,,Cardamom 100 g,1,420,420
1237,22/02/2026,Anjali S.,Turmeric 500 g,1,180,180
1237,22/02/2026,Anjali S.,Cinnamon sticks 100 g,1,160,160
1238,22/02/2026,Sunday Bakehouse,Tea masala 150 g,4,210,840
1238,22/02/2026,Sunday Bakehouse,Cinnamon sticks 100 g,3,160,480
1238,22/02/2026,Sunday Bakehouse,"Gift box, 6 spices",2,890,1780
1239,23/02/2026,Corner Table,Cardamom 100 g,5,420,2100
1239,23/02/2026,Corner Table,Cinnamon sticks 100 g,5,160,800
1239,23/02/2026,Corner Table,Black pepper 250 g,3,310,930
1240,23/02/2026,Nisha V.,Turmeric 500 g,2,180,360
1241,23/02/2026,Priya N.,Garam masala 200 g,1,240,240
1241,23/02/2026,Priya N.,Black pepper 250 g,1,310,310
1242,23/02/2026,Tidewater Kitchen,Garam masala 200 g,5,240,1200
1242,23/02/2026,Tidewater Kitchen,Black pepper 250 g,7,310,2170
1243,24/02/2026,Anjali N.,Cardamom 100 g,2,420,840
1244,24/02/2026,Divya P.,Tea masala 150 g,1,210,210
1245,24/02/2026,Tara N.,Black pepper 250 g,2,310,620
1246,24/02/2026,Vivek N.,Cardamom 100 g,2,420,840
1246,24/02/2026,Vivek N.,Turmeric 500 g,1,180,180
1246,24/02/2026,Vivek N.,Cinnamon sticks 100 g,2,160,320
1247,26/02/2026,Fathima S.,Cardamom 100 g,1,420,420
1247,26/02/2026,Fathima S.,Turmeric 500 g,1,180,180
1248,26/02/2026,Joseph T.,Tea masala 150 g,2,210,420
1248,26/02/2026,Joseph T.,Black pepper 250 g,2,310,620
1249,26/02/2026,Rahul V.,Black pepper 250 g,2,310,620
1250,26/02/2026,Vivek R.,Cloves 100 g,1,260,260
1250,26/02/2026,Vivek R.,Turmeric 500 g,1,180,180
1250,26/02/2026,Vivek R.,Black pepper 250 g,2,310,620
1251,27/02/2026,Tara P.,Garam masala 200 g,2,240,480
1251,27/02/2026,Tara P.,Tea masala 150 g,2,210,420
1252,28/02/2026,Asha V.,Black pepper 250 g,2,310,620
1253,28/02/2026,Kiran P.,Garam masala 200 g,1,240,240
1254,28/02/2026,Paper Boat Cafe,Turmeric 500 g,5,180,900
1255,02/03/2026,Kiran V.,Black pepper 250 g,2,310,620
1255,02/03/2026,Kiran V.,Cardamom 100 g,1,420,420
1256,02/03/2026,Six Spoons,Black pepper 250 g,6,310,1860
1256,02/03/2026,Six Spoons,Cardamom 100 g,3,420,1260
1256,02/03/2026,Six Spoons,Tea masala 150 g,3,210,630
1257,02/03/2026,The Lunch Room,Cardamom 100 g,3,420,1260
1257,02/03/2026,The Lunch Room,Garam masala 200 g,2,240,480
1257,02/03/2026,The Lunch Room,Cloves 100 g,3,260,780
1258,04/03/2026,,Tea masala 150 g,1,210,210
1259,04/03/2026,Blue Lamp Cafe,Garam masala 200 g,6,240,1440
1259,04/03/2026,Blue Lamp Cafe,"Gift box, 6 spices",2,890,1780
1259,04/03/2026,Blue Lamp Cafe,Cloves 100 g,7,260,1820
1260,04/03/2026,Little Oven Bakery,Black pepper 250 g,7,310,2170
1261,04/03/2026,Sameer R.,Cinnamon sticks 100 g,2,160,320
1261,04/03/2026,Sameer R.,Garam masala 200 g,1,240,240
1262,05/03/2026,Arjun K.,Cinnamon sticks 100 g,1,160,160
1263,05/03/2026,Imran V.,Tea masala 150 g,2,210,420
1263,05/03/2026,Imran V.,Garam masala 200 g,1,240,240
1264,05/03/2026,Reena R.,Cardamom 100 g,1,420,420
1265,06/03/2026,Meera N.,Cinnamon sticks 100 g,1,160,160
1265,06/03/2026,Meera N.,Black pepper 250 g,2,310,620
1266,07/03/2026,Old Pier Diner,Garam masala 200 g,2,240,480
1266,07/03/2026,Old Pier Diner,Black pepper 250 g,3,310,930
1267,09/03/2026,Naveen N.,Black pepper 250 g,1,310,310
1268,09/03/2026,Nisha T.,Turmeric 500 g,1,180,180
1268,09/03/2026,Nisha T.,Cardamom 100 g,2,420,840
1268,09/03/2026,Nisha T.,"Gift box, 6 spices",2,890,1780
1269,09/03/2026,Sameer M.,Turmeric 500 g,1,180,180
1270,10/03/2026,Anjali S.,Black pepper 250 g,2,310,620
1270,10/03/2026,Anjali S.,Turmeric 500 g,1,180,180
1271,10/03/2026,Sunday Bakehouse,Cardamom 100 g,3,420,1260
1271,10/03/2026,Sunday Bakehouse,Black pepper 250 g,5,310,1550
1272,11/03/2026,Asha P.,Tea masala 150 g,2,210,420
1273,11/03/2026,Fathima K.,Tea masala 150 g,2,210,420
1273,11/03/2026,Fathima K.,Turmeric 500 g,2,180,360
1274,12/03/2026,Corner Table,Black pepper 250 g,4,310,1240
1274,12/03/2026,Corner Table,Tea masala 150 g,5,210,1050
1275,12/03/2026,Joseph M.,Cinnamon sticks 100 g,2,160,320
1275,12/03/2026,Joseph M.,Black pepper 250 g,2,310,620
1276,13/03/2026,Hiba V.,Garam masala 200 g,2,240,480
1276,13/03/2026,Hiba V.,Cinnamon sticks 100 g,1,160,160
1277,13/03/2026,Rain Tree Restaurant,Cardamom 100 g,7,420,2940
1277,13/03/2026,Rain Tree Restaurant,Black pepper 250 g,5,310,1550
1278,13/03/2026,Vivek N.,Black pepper 250 g,2,310,620
1278,13/03/2026,Vivek N.,Cloves 100 g,2,260,520
1278,13/03/2026,Vivek N.,Turmeric 500 g,1,180,180
1279,14/03/2026,Leena S.,Black pepper 250 g,1,310,310
1279,14/03/2026,Leena S.,Garam masala 200 g,1,240,240
1279,14/03/2026,Leena S.,"Gift box, 6 spices",1,890,890
1280,15/03/2026,Joseph T.,Tea masala 150 g,1,210,210
1280,15/03/2026,Joseph T.,"Gift box, 6 spices",1,890,890
1281,16/03/2026,Tom M.,Cloves 100 g,2,260,520
1282,17/03/2026,Nisha K.,Garam masala 200 g,2,240,480
1282,17/03/2026,Nisha K.,Cardamom 100 g,2,420,840
1282,17/03/2026,Nisha K.,Cloves 100 g,2,260,520
1283,18/03/2026,Hiba S.,Cardamom 100 g,1,420,420
1284,18/03/2026,Little Oven Bakery,Cardamom 100 g,3,420,1260
1285,18/03/2026,Sameer N.,Tea masala 150 g,1,210,210
1286,18/03/2026,Six Spoons,Turmeric 500 g,2,180,360
1286,18/03/2026,Six Spoons,Black pepper 250 g,7,310,2170
1287,18/03/2026,Tidewater Kitchen,Garam masala 200 g,6,240,1440
1288,19/03/2026,Tara S.,Turmeric 500 g,2,180,360
1289,20/03/2026,Paper Boat Cafe,Black pepper 250 g,3,310,930
1289,20/03/2026,Paper Boat Cafe,Cinnamon sticks 100 g,4,160,640
1289,20/03/2026,Paper Boat Cafe,Tea masala 150 g,5,210,1050
1290,21/03/2026,Leena K.,Garam masala 200 g,1,240,240
1290,21/03/2026,Leena K.,Cloves 100 g,2,260,520
1291,22/03/2026,Asha S.,Cloves 100 g,1,260,260
1292,22/03/2026,Tara N.,Cardamom 100 g,1,420,420
1293,23/03/2026,Blue Lamp Cafe,Black pepper 250 g,2,310,620
1293,23/03/2026,Blue Lamp Cafe,"Gift box, 6 spices",2,890,1780
1293,23/03/2026,Blue Lamp Cafe,Turmeric 500 g,5,180,900
1294,23/03/2026,Sunday Bakehouse,Garam masala 200 g,6,240,1440
1295,24/03/2026,Meera N.,Cardamom 100 g,2,420,840
1295,24/03/2026,Meera N.,Black pepper 250 g,2,310,620
1295,24/03/2026,Meera N.,Turmeric 500 g,2,180,360
1296,24/03/2026,Zara T.,Garam masala 200 g,2,240,480
1297,25/03/2026,Corner Table,Cinnamon sticks 100 g,5,160,800
1298,25/03/2026,Reena R.,Garam masala 200 g,2,240,480
1298,25/03/2026,Reena R.,Black pepper 250 g,2,310,620
1299,28/03/2026,Divya P.,Garam masala 200 g,1,240,240
1300,28/03/2026,Little Oven Bakery,Turmeric 500 g,7,180,1260
1300,28/03/2026,Little Oven Bakery,Tea masala 150 g,4,210,840
1301,28/03/2026,Naveen N.,Garam masala 200 g,1,240,240
1302,28/03/2026,Old Pier Diner,Tea masala 150 g,3,210,630
1302,28/03/2026,Old Pier Diner,"Gift box, 6 spices",3,890,2670
1302,28/03/2026,Old Pier Diner,Turmeric 500 g,3,180,540
1303,28/03/2026,Tara P.,"Gift box, 6 spices",2,890,1780
1304,28/03/2026,The Lunch Room,Tea masala 150 g,2,210,420
1305,29/03/2026,Rahul V.,Black pepper 250 g,1,310,310
1305,29/03/2026,Rahul V.,Cinnamon sticks 100 g,1,160,160
1306,31/03/2026,Fathima S.,Garam masala 200 g,2,240,480
1306,31/03/2026,Fathima S.,Cardamom 100 g,1,420,420
1307,01/04/2026,Asha V.,Cardamom 100 g,1,420,420
1307,01/04/2026,Asha V.,"Gift box, 6 spices",1,890,890
1308,01/04/2026,Blue Lamp Cafe,Cardamom 100 g,2,420,840
1309,01/04/2026,Leena S.,Black pepper 250 g,2,310,620
1309,01/04/2026,Leena S.,Tea masala 150 g,1,210,210
1310,01/04/2026,Sameer R.,Tea masala 150 g,1,210,210
1310,01/04/2026,Sameer R.,Cardamom 100 g,1,420,420
1311,01/04/2026,Sunday Bakehouse,Tea masala 150 g,7,210,1470
1312,02/04/2026,Anjali S.,Turmeric 500 g,1,180,180
1312,02/04/2026,Anjali S.,Tea masala 150 g,2,210,420
1312,02/04/2026,Anjali S.,Black pepper 250 g,2,310,620
1313,02/04/2026,Hiba V.,Black pepper 250 g,1,310,310
1314,03/04/2026,Arjun K.,Cardamom 100 g,2,420,840
1315,03/04/2026,Six Spoons,Tea masala 150 g,7,210,1470
1315,03/04/2026,Six Spoons,Black pepper 250 g,7,310,2170
1316,04/04/2026,Ajay R.,Cloves 100 g,1,260,260
1316,04/04/2026,Ajay R.,Cardamom 100 g,2,420,840
1317,04/04/2026,Joseph T.,Tea masala 150 g,1,210,210
1318,05/04/2026,Sameer M.,Garam masala 200 g,1,240,240
1318,05/04/2026,Sameer M.,Cardamom 100 g,1,420,420
1319,06/04/2026,Asha P.,Cardamom 100 g,1,420,420
1319,06/04/2026,Asha P.,Black pepper 250 g,1,310,310
1320,06/04/2026,Manoj K.,Tea masala 150 g,1,210,210
1320,06/04/2026,Manoj K.,"Gift box, 6 spices",2,890,1780
1320,06/04/2026,Manoj K.,Cardamom 100 g,1,420,420
1321,06/04/2026,Nisha V.,Tea masala 150 g,1,210,210
1322,06/04/2026,Ravi P.,Black pepper 250 g,2,310,620
1322,06/04/2026,Ravi P.,Turmeric 500 g,2,180,360
1323,08/04/2026,Arjun M.,Garam masala 200 g,2,240,480
1324,08/04/2026,Leena K.,Tea masala 150 g,2,210,420
1325,08/04/2026,Nisha N.,Black pepper 250 g,2,310,620
1325,08/04/2026,Nisha N.,Turmeric 500 g,2,180,360
1325,08/04/2026,Nisha N.,Garam masala 200 g,2,240,480
1326,08/04/2026,Rain Tree Restaurant,Tea masala 150 g,6,210,1260
1327,09/04/2026,Vivek N.,Garam masala 200 g,1,240,240
1328,10/04/2026,Corner Table,Garam masala 200 g,2,240,480
1328,10/04/2026,Corner Table,Cinnamon sticks 100 g,5,160,800
1328,10/04/2026,Corner Table,Cloves 100 g,3,260,780
1329,11/04/2026,Little Oven Bakery,Black pepper 250 g,5,310,1550
1329,11/04/2026,Little Oven Bakery,"Gift box, 6 spices",2,890,1780
1330,13/04/2026,Hiba S.,Cardamom 100 g,2,420,840
1330,13/04/2026,Hiba S.,Tea masala 150 g,2,210,420
1331,13/04/2026,Kiran P.,Cardamom 100 g,1,420,420
1331,13/04/2026,Kiran P.,Tea masala 150 g,1,210,210
1331,13/04/2026,Kiran P.,Garam masala 200 g,2,240,480
1332,13/04/2026,Paper Boat Cafe,Cinnamon sticks 100 g,6,160,960
1332,13/04/2026,Paper Boat Cafe,Turmeric 500 g,3,180,540
1333,13/04/2026,Tidewater Kitchen,Cardamom 100 g,4,420,1680
1333,13/04/2026,Tidewater Kitchen,Black pepper 250 g,7,310,2170
1333,13/04/2026,Tidewater Kitchen,Tea masala 150 g,4,210,840
1334,14/04/2026,Tom M.,Turmeric 500 g,1,180,180
1335,15/04/2026,Sameer N.,Garam masala 200 g,2,240,480
1335,15/04/2026,Sameer N.,Black pepper 250 g,2,310,620
1335,15/04/2026,Sameer N.,"Gift box, 6 spices",2,890,1780
1336,15/04/2026,Sunday Bakehouse,"Gift box, 6 spices",3,890,2670
1337,15/04/2026,Tara S.,"Gift box, 6 spices",2,890,1780
1338,16/04/2026,Nisha T.,Cloves 100 g,2,260,520
1339,16/04/2026,Old Pier Diner,Cardamom 100 g,3,420,1260
1339,16/04/2026,Old Pier Diner,Turmeric 500 g,6,180,1080
1339,16/04/2026,Old Pier Diner,Black pepper 250 g,6,310,1860
1340,16/04/2026,Six Spoons,Garam masala 200 g,6,240,1440
1340,16/04/2026,Six Spoons,Cardamom 100 g,4,420,1680
1340,16/04/2026,Six Spoons,Black pepper 250 g,7,310,2170
1341,17/04/2026,Vivek R.,Cinnamon sticks 100 g,2,160,320
1342,18/04/2026,Divya P.,Turmeric 500 g,1,180,180
1342,18/04/2026,Divya P.,Garam masala 200 g,1,240,240
1342,18/04/2026,Divya P.,Cinnamon sticks 100 g,1,160,160
1343,18/04/2026,Fathima K.,Garam masala 200 g,1,240,240
1344,18/04/2026,Joseph K.,"Gift box, 6 spices",2,890,1780
1344,18/04/2026,Joseph K.,Tea masala 150 g,1,210,210
1345,18/04/2026,Joseph M.,Garam masala 200 g,1,240,240
1346,18/04/2026,Kiran T.,Tea masala 150 g,2,210,420
1347,18/04/2026,Tara V.,Cinnamon sticks 100 g,2,160,320
1348,19/04/2026,Blue Lamp Cafe,Tea masala 150 g,5,210,1050
1349,19/04/2026,Kiran V.,Cinnamon sticks 100 g,2,160,320
1349,19/04/2026,Kiran V.,Cardamom 100 g,2,420,840
1350,19/04/2026,Meera N.,Turmeric 500 g,1,180,180
1350,19/04/2026,Meera N.,Garam masala 200 g,2,240,480
1351,19/04/2026,Meera R.,Cardamom 100 g,1,420,420
1351,19/04/2026,Meera R.,Black pepper 250 g,1,310,310
1352,19/04/2026,Nisha K.,Cardamom 100 g,2,420,840
1352,19/04/2026,Nisha K.,Tea masala 150 g,1,210,210
1352,19/04/2026,Nisha K.,Garam masala 200 g,1,240,240
1353,19/04/2026,Rahul V.,Cardamom 100 g,2,420,840
1354,22/04/2026,Imran V.,Cardamom 100 g,2,420,840
1354,22/04/2026,Imran V.,Garam masala 200 g,1,240,240
1355,23/04/2026,Corner Table,Garam masala 200 g,7,240,1680
1356,24/04/2026,The Lunch Room,Black pepper 250 g,6,310,1860
1356,24/04/2026,The Lunch Room,Garam masala 200 g,3,240,720
1357,25/04/2026,Sameer R.,Cloves 100 g,1,260,260
1357,25/04/2026,Sameer R.,Garam masala 200 g,1,240,240
1358,27/04/2026,Naveen N.,Black pepper 250 g,1,310,310
1358,27/04/2026,Naveen N.,Garam masala 200 g,1,240,240
1359,27/04/2026,Paper Boat Cafe,Garam masala 200 g,2,240,480
1359,27/04/2026,Paper Boat Cafe,Black pepper 250 g,5,310,1550
1360,27/04/2026,Rain Tree Restaurant,Turmeric 500 g,5,180,900
1361,27/04/2026,Vivek N.,Black pepper 250 g,1,310,310
1362,28/04/2026,Little Oven Bakery,Turmeric 500 g,6,180,1080
1363,28/04/2026,Old Pier Diner,Garam masala 200 g,3,240,720
1363,28/04/2026,Old Pier Diner,Turmeric 500 g,7,180,1260
1363,28/04/2026,Old Pier Diner,Cinnamon sticks 100 g,5,160,800
1364,28/04/2026,Ravi P.,Cloves 100 g,2,260,520
1365,29/04/2026,Hiba V.,Garam masala 200 g,2,240,480
1365,29/04/2026,Hiba V.,Cloves 100 g,1,260,260
1366,29/04/2026,Joseph T.,Cardamom 100 g,2,420,840
1366,29/04/2026,Joseph T.,Black pepper 250 g,2,310,620
1367,29/04/2026,Nisha N.,Tea masala 150 g,1,210,210
1368,01/05/2026,Joseph S.,Cinnamon sticks 100 g,1,160,160
1368,01/05/2026,Joseph S.,Garam masala 200 g,1,240,240
1369,01/05/2026,Tara N.,Black pepper 250 g,1,310,310
1369,01/05/2026,Tara N.,Cardamom 100 g,2,420,840
1370,02/05/2026,Six Spoons,Cinnamon sticks 100 g,6,160,960
1371,03/05/2026,Corner Table,Garam masala 200 g,2,240,480
1372,04/05/2026,Sunday Bakehouse,Black pepper 250 g,5,310,1550
1373,05/05/2026,Arjun K.,Garam masala 200 g,2,240,480
1373,05/05/2026,Arjun K.,Black pepper 250 g,2,310,620
1374,05/05/2026,Reena R.,Black pepper 250 g,2,310,620
1375,06/05/2026,,Garam masala 200 g,1,240,240
1376,06/05/2026,Blue Lamp Cafe,Cardamom 100 g,4,420,1680
1377,06/05/2026,Leena S.,Turmeric 500 g,1,180,180
1377,06/05/2026,Leena S.,Garam masala 200 g,1,240,240
1378,06/05/2026,Sameer N.,Black pepper 250 g,2,310,620
1379,07/05/2026,Asha S.,Tea masala 150 g,1,210,210
1379,07/05/2026,Asha S.,Cinnamon sticks 100 g,2,160,320
1380,07/05/2026,Leena K.,Tea masala 150 g,2,210,420
1381,08/05/2026,Anjali S.,"Gift box, 6 spices",1,890,890
1382,09/05/2026,Kiran P.,Black pepper 250 g,1,310,310
1383,09/05/2026,Little Oven Bakery,Cinnamon sticks 100 g,2,160,320
1383,09/05/2026,Little Oven Bakery,Garam masala 200 g,5,240,1200
1383,09/05/2026,Little Oven Bakery,Cardamom 100 g,6,420,2520
1384,09/05/2026,Paper Boat Cafe,Black pepper 250 g,5,310,1550
1384,09/05/2026,Paper Boat Cafe,Tea masala 150 g,7,210,1470
1385,10/05/2026,Tara S.,Black pepper 250 g,1,310,310
1385,10/05/2026,Tara S.,Cardamom 100 g,2,420,840
1385,10/05/2026,Tara S.,Cinnamon sticks 100 g,2,160,320
1386,10/05/2026,The Lunch Room,Tea masala 150 g,5,210,1050
1386,10/05/2026,The Lunch Room,Garam masala 200 g,3,240,720
1386,10/05/2026,The Lunch Room,Cardamom 100 g,6,420,2520
1387,12/05/2026,Asha V.,Garam masala 200 g,1,240,240
1388,12/05/2026,Hiba S.,Black pepper 250 g,1,310,310
1389,12/05/2026,Joseph K.,Black pepper 250 g,2,310,620
1389,12/05/2026,Joseph K.,Tea masala 150 g,1,210,210
1390,12/05/2026,Nisha T.,Tea masala 150 g,1,210,210
1391,12/05/2026,Tidewater Kitchen,Black pepper 250 g,4,310,1240
1391,12/05/2026,Tidewater Kitchen,Tea masala 150 g,4,210,840
1391,12/05/2026,Tidewater Kitchen,Cardamom 100 g,6,420,2520
1392,13/05/2026,Nisha V.,Garam masala 200 g,1,240,240
1393,13/05/2026,Sameer M.,Cardamom 100 g,2,420,840
1393,13/05/2026,Sameer M.,Garam masala 200 g,1,240,240
1394,15/05/2026,Kiran V.,Cardamom 100 g,2,420,840
1394,15/05/2026,Kiran V.,Garam masala 200 g,2,240,480
1394,15/05/2026,Kiran V.,Cinnamon sticks 100 g,1,160,160
1395,15/05/2026,Naveen N.,Black pepper 250 g,2,310,620
1395,15/05/2026,Naveen N.,Garam masala 200 g,2,240,480
1396,17/05/2026,Corner Table,Turmeric 500 g,4,180,720
1397,17/05/2026,Tom M.,Black pepper 250 g,1,310,310
1397,17/05/2026,Tom M.,Garam masala 200 g,2,240,480
1398,18/05/2026,Asha P.,Cinnamon sticks 100 g,2,160,320
1398,18/05/2026,Asha P.,Cardamom 100 g,1,420,420
1399,18/05/2026,Rahul V.,Garam masala 200 g,1,240,240
1399,18/05/2026,Rahul V.,Tea masala 150 g,2,210,420
1399,18/05/2026,Rahul V.,Cloves 100 g,1,260,260
1400,18/05/2026,Sara V.,Cinnamon sticks 100 g,2,160,320
1400,18/05/2026,Sara V.,Turmeric 500 g,1,180,180
1401,19/05/2026,Divya P.,Tea masala 150 g,1,210,210
1402,19/05/2026,Fathima K.,Cardamom 100 g,1,420,420
1402,19/05/2026,Fathima K.,Tea masala 150 g,2,210,420
1403,20/05/2026,Six Spoons,Black pepper 250 g,5,310,1550
1404,20/05/2026,Vivek N.,Cloves 100 g,1,260,260
1405,21/05/2026,Manoj K.,Black pepper 250 g,1,310,310
1406,21/05/2026,Meera N.,Garam masala 200 g,1,240,240
1407,21/05/2026,Old Pier Diner,Cardamom 100 g,5,420,2100
1407,21/05/2026,Old Pier Diner,Cloves 100 g,5,260,1300
1407,21/05/2026,Old Pier Diner,Turmeric 500 g,3,180,540
1408,21/05/2026,Paper Boat Cafe,Black pepper 250 g,4,310,1240
1408,21/05/2026,Paper Boat Cafe,Cloves 100 g,6,260,1560
1409,22/05/2026,Sunday Bakehouse,Turmeric 500 g,5,180,900
1409,22/05/2026,Sunday Bakehouse,Cloves 100 g,5,260,1300
1409,22/05/2026,Sunday Bakehouse,Black pepper 250 g,6,310,1860
1410,24/05/2026,Blue Lamp Cafe,Cloves 100 g,4,260,1040
1410,24/05/2026,Blue Lamp Cafe,"Gift box, 6 spices",6,890,5340
1411,24/05/2026,Tara P.,Garam masala 200 g,1,240,240
1411,24/05/2026,Tara P.,Black pepper 250 g,1,310,310
1412,24/05/2026,Zara T.,Black pepper 250 g,1,310,310
1412,24/05/2026,Zara T.,Cloves 100 g,1,260,260
1413,25/05/2026,Joseph T.,"Gift box, 6 spices",1,890,890
1413,25/05/2026,Joseph T.,Cardamom 100 g,2,420,840
1413,25/05/2026,Joseph T.,Turmeric 500 g,1,180,180
1414,25/05/2026,Ravi P.,Garam masala 200 g,1,240,240
1415,26/05/2026,Nisha N.,Cloves 100 g,2,260,520
1415,26/05/2026,Nisha N.,Garam masala 200 g,2,240,480
1416,26/05/2026,Rain Tree Restaurant,Cardamom 100 g,5,420,2100
1417,27/05/2026,Corner Table,Cloves 100 g,7,260,1820
1417,27/05/2026,Corner Table,Cinnamon sticks 100 g,5,160,800
1418,27/05/2026,Vivek R.,Black pepper 250 g,2,310,620
1418,27/05/2026,Vivek R.,Cardamom 100 g,2,420,840
1419,28/05/2026,,"Gift box, 6 spices",1,890,890
1420,28/05/2026,Sameer N.,Cardamom 100 g,1,420,420
1421,29/05/2026,Little Oven Bakery,Turmeric 500 g,5,180,900
1421,29/05/2026,Little Oven Bakery,Garam masala 200 g,3,240,720
1422,30/05/2026,Imran V.,Cinnamon sticks 100 g,1,160,160
1422,30/05/2026,Imran V.,Black pepper 250 g,2,310,620
1423,30/05/2026,Tom N.,Garam masala 200 g,1,240,240
1424,31/05/2026,Fathima S.,Cardamom 100 g,1,420,420
1424,31/05/2026,Fathima S.,Tea masala 150 g,2,210,420
1425,31/05/2026,Tara S.,Cloves 100 g,2,260,520
1425,31/05/2026,Tara S.,Tea masala 150 g,2,210,420
1426,01/06/2026,Fathima P.,Garam masala 200 g,2,240,480
1426,01/06/2026,Fathima P.,Turmeric 500 g,2,180,360
1427,01/06/2026,Joseph M.,Cardamom 100 g,2,420,840
1427,01/06/2026,Joseph M.,"Gift box, 6 spices",2,890,1780
1428,01/06/2026,Kiran T.,Turmeric 500 g,2,180,360
1428,01/06/2026,Kiran T.,Cardamom 100 g,1,420,420
1428,01/06/2026,Kiran T.,Cinnamon sticks 100 g,1,160,160
1429,01/06/2026,Six Spoons,Cardamom 100 g,5,420,2100
1430,02/06/2026,Ajay R.,Garam masala 200 g,1,240,240
1430,02/06/2026,Ajay R.,Tea masala 150 g,2,210,420
1431,02/06/2026,Paper Boat Cafe,Cinnamon sticks 100 g,6,160,960
1431,02/06/2026,Paper Boat Cafe,Cardamom 100 g,3,420,1260
1432,02/06/2026,The Lunch Room,"Gift box, 6 spices",5,890,4450
1433,03/06/2026,Old Pier Diner,Cardamom 100 g,4,420,1680
1433,03/06/2026,Old Pier Diner,Cloves 100 g,2,260,520
1433,03/06/2026,Old Pier Diner,Black pepper 250 g,3,310,930
1434,03/06/2026,Tara V.,Turmeric 500 g,1,180,180
1434,03/06/2026,Tara V.,Black pepper 250 g,2,310,620
1435,04/06/2026,Kiran P.,Turmeric 500 g,1,180,180
1435,04/06/2026,Kiran P.,Black pepper 250 g,2,310,620
1436,04/06/2026,Leena S.,Garam masala 200 g,2,240,480
1436,04/06/2026,Leena S.,Cardamom 100 g,2,420,840
1437,04/06/2026,Nisha V.,Tea masala 150 g,2,210,420
1437,04/06/2026,Nisha V.,Cinnamon sticks 100 g,1,160,160
1438,04/06/2026,Sunday Bakehouse,Garam masala 200 g,3,240,720
1439,05/06/2026,Corner Table,Garam masala 200 g,7,240,1680
1440,06/06/2026,Tom M.,"Gift box, 6 spices",1,890,890
1441,07/06/2026,Arjun M.,"Gift box, 6 spices",1,890,890
1441,07/06/2026,Arjun M.,Cloves 100 g,1,260,260
1442,07/06/2026,Hiba S.,Turmeric 500 g,2,180,360
1443,07/06/2026,Leena K.,Turmeric 500 g,1,180,180
1443,07/06/2026,Leena K.,Cinnamon sticks 100 g,1,160,160
1444,07/06/2026,Rahul V.,Cloves 100 g,1,260,260
1444,07/06/2026,Rahul V.,Garam masala 200 g,1,240,240
1444,07/06/2026,Rahul V.,Cardamom 100 g,2,420,840
1445,07/06/2026,Reena R.,Turmeric 500 g,1,180,180
1446,07/06/2026,Sameer R.,Garam masala 200 g,2,240,480
1446,07/06/2026,Sameer R.,Tea masala 150 g,1,210,210
1447,08/06/2026,Arjun K.,Cinnamon sticks 100 g,1,160,160
1447,08/06/2026,Arjun K.,Garam masala 200 g,1,240,240
1447,08/06/2026,Arjun K.,Tea masala 150 g,2,210,420
1448,08/06/2026,Nisha T.,"Gift box, 6 spices",2,890,1780
1449,09/06/2026,Asha P.,Cinnamon sticks 100 g,2,160,320
1450,09/06/2026,Fathima N.,Cardamom 100 g,1,420,420
1450,09/06/2026,Fathima N.,Garam masala 200 g,1,240,240
1451,09/06/2026,Nisha K.,"Gift box, 6 spices",1,890,890
1451,09/06/2026,Nisha K.,Cardamom 100 g,2,420,840
1451,09/06/2026,Nisha K.,Cinnamon sticks 100 g,1,160,160
1452,10/06/2026,,Cloves 100 g,1,260,260
1453,10/06/2026,Hiba V.,Cardamom 100 g,2,420,840
1453,10/06/2026,Hiba V.,Black pepper 250 g,2,310,620
1454,10/06/2026,Six Spoons,Black pepper 250 g,2,310,620
1454,10/06/2026,Six Spoons,Garam masala 200 g,7,240,1680
1455,10/06/2026,Tidewater Kitchen,Tea masala 150 g,5,210,1050
1456,11/06/2026,Anjali S.,Cinnamon sticks 100 g,1,160,160
1456,11/06/2026,Anjali S.,"Gift box, 6 spices",1,890,890
1456,11/06/2026,Anjali S.,Turmeric 500 g,2,180,360
1457,11/06/2026,Blue Lamp Cafe,Garam masala 200 g,5,240,1200
1457,11/06/2026,Blue Lamp Cafe,Cardamom 100 g,5,420,2100
1458,12/06/2026,Asha S.,Garam masala 200 g,1,240,240
1459,12/06/2026,Joseph K.,Garam masala 200 g,2,240,480
1459,12/06/2026,Joseph K.,Turmeric 500 g,2,180,360
1460,12/06/2026,Kiran N.,"Gift box, 6 spices",2,890,1780
1460,12/06/2026,Kiran N.,Tea masala 150 g,1,210,210
1461,14/06/2026,Tara N.,Turmeric 500 g,2,180,360
1462,15/06/2026,Ajay T.,Cloves 100 g,2,260,520
1462,15/06/2026,Ajay T.,"Gift box, 6 spices",2,890,1780
1462,15/06/2026,Ajay T.,Garam masala 200 g,2,240,480
1463,15/06/2026,Naveen N.,Black pepper 250 g,2,310,620
1464,15/06/2026,The Lunch Room,Tea masala 150 g,2,210,420
1464,15/06/2026,The Lunch Room,Black pepper 250 g,6,310,1860
1465,16/06/2026,,Tea masala 150 g,1,210,210
1466,16/06/2026,Joseph T.,Tea masala 150 g,1,210,210
1467,16/06/2026,Rain Tree Restaurant,Cardamom 100 g,6,420,2520
1468,16/06/2026,Sameer M.,Turmeric 500 g,1,180,180
1469,17/06/2026,Corner Table,Cinnamon sticks 100 g,6,160,960
1469,17/06/2026,Corner Table,Turmeric 500 g,5,180,900
1469,17/06/2026,Corner Table,Garam masala 200 g,2,240,480
1470,17/06/2026,Meera R.,Black pepper 250 g,2,310,620
1470,17/06/2026,Meera R.,Tea masala 150 g,2,210,420
1471,17/06/2026,Vivek N.,Garam masala 200 g,2,240,480
1472,18/06/2026,Ravi P.,Tea masala 150 g,2,210,420
1473,19/06/2026,Little Oven Bakery,Garam masala 200 g,7,240,1680
1473,19/06/2026,Little Oven Bakery,Cinnamon sticks 100 g,3,160,480
1473,19/06/2026,Little Oven Bakery,Cardamom 100 g,3,420,1260
1474,19/06/2026,Meera N.,Tea masala 150 g,1,210,210
1475,20/06/2026,Asha V.,Cinnamon sticks 100 g,1,160,160
1475,20/06/2026,Asha V.,Turmeric 500 g,1,180,180
1476,21/06/2026,Sunday Bakehouse,Turmeric 500 g,7,180,1260
1476,21/06/2026,Sunday Bakehouse,Garam masala 200 g,5,240,1200
1477,21/06/2026,Tara S.,Cloves 100 g,1,260,260
1477,21/06/2026,Tara S.,Garam masala 200 g,1,240,240
1478,23/06/2026,Old Pier Diner,Tea masala 150 g,3,210,630
1479,24/06/2026,Blue Lamp Cafe,Garam masala 200 g,7,240,1680
1479,24/06/2026,Blue Lamp Cafe,Turmeric 500 g,4,180,720
1479,24/06/2026,Blue Lamp Cafe,Cloves 100 g,6,260,1560
1480,24/06/2026,Kiran V.,Cardamom 100 g,1,420,420
1480,24/06/2026,Kiran V.,Black pepper 250 g,2,310,620
1481,24/06/2026,Paper Boat Cafe,Cloves 100 g,5,260,1300
1481,24/06/2026,Paper Boat Cafe,"Gift box, 6 spices",5,890,4450
1482,25/06/2026,Corner Table,Black pepper 250 g,6,310,1860
1482,25/06/2026,Corner Table,Cinnamon sticks 100 g,2,160,320
1482,25/06/2026,Corner Table,Cardamom 100 g,6,420,2520
1483,26/06/2026,,Cinnamon sticks 100 g,1,160,160
1484,26/06/2026,Sameer N.,Garam masala 200 g,2,240,480
1484,26/06/2026,Sameer N.,Black pepper 250 g,1,310,310
1485,26/06/2026,Tidewater Kitchen,Cloves 100 g,6,260,1560
1486,27/06/2026,Hiba S.,Garam masala 200 g,2,240,480
1487,28/06/2026,Rahul V.,Black pepper 250 g,1,310,310
1487,28/06/2026,Rahul V.,Cinnamon sticks 100 g,2,160,320
1488,29/06/2026,Divya P.,"Gift box, 6 spices",2,890,1780
1488,29/06/2026,Divya P.,Garam masala 200 g,2,240,480
1489,29/06/2026,Joseph S.,Black pepper 250 g,2,310,620
1489,29/06/2026,Joseph S.,Garam masala 200 g,2,240,480
1490,29/06/2026,Vivek R.,Tea masala 150 g,1,210,210
1491,30/06/2026,Fathima K.,Garam masala 200 g,1,240,240
1492,30/06/2026,Imran V.,Cloves 100 g,2,260,520
1493,30/06/2026,Leena K.,Tea masala 150 g,2,210,420
1493,30/06/2026,Leena K.,Cloves 100 g,1,260,260
1494,30/06/2026,Little Oven Bakery,Cardamom 100 g,5,420,2100
1494,30/06/2026,Little Oven Bakery,Black pepper 250 g,3,310,930
1495,30/06/2026,Six Spoons,Cardamom 100 g,3,420,1260
1495,30/06/2026,Six Spoons,Black pepper 250 g,5,310,1550
1496,30/06/2026,Tara P.,Cardamom 100 g,1,420,420
1496,30/06/2026,Tara P.,"Gift box, 6 spices",2,890,1780
1497,30/06/2026,Tom N.,Garam masala 200 g,2,240,480
1498,01/07/2026,Rain Tree Restaurant,Cardamom 100 g,4,420,1680
1498,01/07/2026,Rain Tree Restaurant,Cloves 100 g,7,260,1820
1498,01/07/2026,Rain Tree Restaurant,Garam masala 200 g,6,240,1440
1499,01/07/2026,Tom M.,Black pepper 250 g,1,310,310
1499,01/07/2026,Tom M.,Garam masala 200 g,1,240,240
1500,03/07/2026,Nisha N.,Black pepper 250 g,2,310,620
1501,04/07/2026,Corner Table,Cardamom 100 g,4,420,1680
1501,04/07/2026,Corner Table,Tea masala 150 g,4,210,840
1502,04/07/2026,Nisha V.,Tea masala 150 g,2,210,420
1502,04/07/2026,Nisha V.,Black pepper 250 g,2,310,620
1503,04/07/2026,Reena R.,Tea masala 150 g,2,210,420
1504,04/07/2026,The Lunch Room,Turmeric 500 g,2,180,360
1504,04/07/2026,The Lunch Room,Garam masala 200 g,5,240,1200
1505,05/07/2026,Meera N.,Tea masala 150 g,2,210,420
1506,07/07/2026,Ajay T.,Black pepper 250 g,1,310,310
1507,07/07/2026,Anjali S.,Tea masala 150 g,2,210,420
1507,07/07/2026,Anjali S.,Garam masala 200 g,2,240,480
1508,07/07/2026,Arjun K.,Turmeric 500 g,2,180,360
1509,07/07/2026,Asha P.,Cardamom 100 g,1,420,420
1510,07/07/2026,Manoj K.,Turmeric 500 g,1,180,180
1510,07/07/2026,Manoj K.,Tea masala 150 g,1,210,210
1511,08/07/2026,Paper Boat Cafe,Garam masala 200 g,2,240,480
1511,08/07/2026,Paper Boat Cafe,Black pepper 250 g,2,310,620
1512,09/07/2026,Blue Lamp Cafe,Tea masala 150 g,7,210,1470
1513,09/07/2026,Nisha T.,Black pepper 250 g,2,310,620
1514,09/07/2026,Sunday Bakehouse,Garam masala 200 g,3,240,720
1514,09/07/2026,Sunday Bakehouse,Tea masala 150 g,5,210,1050
1514,09/07/2026,Sunday Bakehouse,Cardamom 100 g,7,420,2940
1515,10/07/2026,Sameer R.,Cloves 100 g,1,260,260
1516,12/07/2026,Fathima S.,Turmeric 500 g,1,180,180
1517,12/07/2026,Old Pier Diner,Tea masala 150 g,6,210,1260
1517,12/07/2026,Old Pier Diner,Cardamom 100 g,6,420,2520
1518,13/07/2026,Corner Table,Cinnamon sticks 100 g,7,160,1120
1518,13/07/2026,Corner Table,Turmeric 500 g,7,180,1260
1519,13/07/2026,Joseph M.,Tea masala 150 g,1,210,210
1520,14/07/2026,Hiba S.,Turmeric 500 g,1,180,180
1520,14/07/2026,Hiba S.,Tea masala 150 g,2,210,420
1520,14/07/2026,Hiba S.,Garam masala 200 g,2,240,480
1521,14/07/2026,Joseph T.,Tea masala 150 g,1,210,210
1521,14/07/2026,Joseph T.,Black pepper 250 g,2,310,620
1521,14/07/2026,Joseph T.,Cardamom 100 g,1,420,420
1522,14/07/2026,Kiran N.,Cloves 100 g,2,260,520
1523,15/07/2026,Little Oven Bakery,Tea masala 150 g,5,210,1050
1524,15/07/2026,Six Spoons,Cloves 100 g,7,260,1820
1524,15/07/2026,Six Spoons,Cardamom 100 g,2,420,840
1524,15/07/2026,Six Spoons,Turmeric 500 g,3,180,540
1525,15/07/2026,Tara S.,Cardamom 100 g,1,420,420
1526,16/07/2026,Zara T.,Garam masala 200 g,1,240,240
1526,16/07/2026,Zara T.,Cinnamon sticks 100 g,1,160,160
1526,16/07/2026,Zara T.,Cardamom 100 g,2,420,840
1527,17/07/2026,Sameer M.,Garam masala 200 g,2,240,480
1527,17/07/2026,Sameer M.,Cinnamon sticks 100 g,1,160,160
1528,17/07/2026,Vivek N.,Cardamom 100 g,1,420,420
1528,17/07/2026,Vivek N.,Cinnamon sticks 100 g,2,160,320
1529,18/07/2026,Hiba V.,Garam masala 200 g,2,240,480
1530,19/07/2026,Kiran T.,Turmeric 500 g,1,180,180
1531,19/07/2026,Ravi P.,Turmeric 500 g,2,180,360
1531,19/07/2026,Ravi P.,"Gift box, 6 spices",2,890,1780
1532,20/07/2026,Tidewater Kitchen,Cardamom 100 g,5,420,2100
1533,21/07/2026,Kiran P.,Garam masala 200 g,2,240,480
1533,21/07/2026,Kiran P.,Turmeric 500 g,1,180,180
1534,21/07/2026,Naveen N.,Cinnamon sticks 100 g,2,160,320
1534,21/07/2026,Naveen N.,Cardamom 100 g,1,420,420
1535,21/07/2026,Tara V.,Turmeric 500 g,2,180,360
1535,21/07/2026,Tara V.,Cinnamon sticks 100 g,1,160,160
1536,22/07/2026,Rain Tree Restaurant,Turmeric 500 g,3,180,540
1536,22/07/2026,Rain Tree Restaurant,Cardamom 100 g,5,420,2100
1536,22/07/2026,Rain Tree Restaurant,Cinnamon sticks 100 g,2,160,320
1537,24/07/2026,Corner Table,Cardamom 100 g,4,420,1680
1537,24/07/2026,Corner Table,Garam masala 200 g,6,240,1440
1537,24/07/2026,Corner Table,Cinnamon sticks 100 g,5,160,800
1538,24/07/2026,Vivek R.,Cinnamon sticks 100 g,1,160,160
1538,24/07/2026,Vivek R.,Turmeric 500 g,1,180,180
1539,25/07/2026,Blue Lamp Cafe,Turmeric 500 g,6,180,1080
1539,25/07/2026,Blue Lamp Cafe,Garam masala 200 g,5,240,1200
1539,25/07/2026,Blue Lamp Cafe,Tea masala 150 g,6,210,1260
1540,25/07/2026,Paper Boat Cafe,Garam masala 200 g,6,240,1440
1541,25/07/2026,The Lunch Room,Tea masala 150 g,7,210,1470
1541,25/07/2026,The Lunch Room,Cardamom 100 g,5,420,2100
1541,25/07/2026,The Lunch Room,Black pepper 250 g,5,310,1550
1542,26/07/2026,Leena K.,Turmeric 500 g,1,180,180
1543,27/07/2026,Divya P.,Cardamom 100 g,2,420,840
1543,27/07/2026,Divya P.,"Gift box, 6 spices",2,890,1780
1543,27/07/2026,Divya P.,Black pepper 250 g,2,310,620
1544,27/07/2026,Joseph K.,Turmeric 500 g,2,180,360
1545,27/07/2026,Nisha K.,Turmeric 500 g,1,180,180
1545,27/07/2026,Nisha K.,Black pepper 250 g,2,310,620
1546,27/07/2026,Nisha N.,Tea masala 150 g,2,210,420
1547,27/07/2026,Old Pier Diner,Garam masala 200 g,7,240,1680
1548,27/07/2026,Sunday Bakehouse,Black pepper 250 g,7,310,2170
1549,28/07/2026,Tom N.,Black pepper 250 g,1,310,310
1550,29/07/2026,Asha S.,Tea masala 150 g,1,210,210
1551,29/07/2026,Asha V.,Cloves 100 g,1,260,260
1551,29/07/2026,Asha V.,Cinnamon sticks 100 g,1,160,160
1552,29/07/2026,Sameer N.,Garam masala 200 g,1,240,240
1552,29/07/2026,Sameer N.,Cardamom 100 g,1,420,420
1552,29/07/2026,Sameer N.,Turmeric 500 g,2,180,360
1553,30/07/2026,Ajay T.,Cloves 100 g,2,260,520
1553,30/07/2026,Ajay T.,Cinnamon sticks 100 g,1,160,160
1554,30/07/2026,Tara N.,Black pepper 250 g,2,310,620
1555,31/07/2026,Arjun M.,Cinnamon sticks 100 g,1,160,160
1555,31/07/2026,Arjun M.,Tea masala 150 g,1,210,210
1556,31/07/2026,Imran V.,Tea masala 150 g,1,210,210
1556,31/07/2026,Imran V.,Black pepper 250 g,1,310,310
1557,31/07/2026,Tom M.,Black pepper 250 g,2,310,620
1557,31/07/2026,Tom M.,Cardamom 100 g,2,420,840
1558,01/08/2026,Ajay R.,Black pepper 250 g,2,310,620
1558,01/08/2026,Ajay R.,Garam masala 200 g,2,240,480
1559,01/08/2026,Fathima P.,Tea masala 150 g,2,210,420
1559,01/08/2026,Fathima P.,Garam masala 200 g,1,240,240
1560,02/08/2026,Anjali S.,Garam masala 200 g,1,240,240
1560,02/08/2026,Anjali S.,Cloves 100 g,1,260,260
1560,02/08/2026,Anjali S.,Black pepper 250 g,1,310,310
1561,02/08/2026,Asha P.,Garam masala 200 g,2,240,480
1561,02/08/2026,Asha P.,Turmeric 500 g,1,180,180
1562,02/08/2026,Rahul V.,Cinnamon sticks 100 g,1,160,160
1562,02/08/2026,Rahul V.,Cardamom 100 g,2,420,840
1563,02/08/2026,Six Spoons,Garam masala 200 g,3,240,720
1563,02/08/2026,Six Spoons,Black pepper 250 g,6,310,1860
1563,02/08/2026,Six Spoons,Cardamom 100 g,5,420,2100
1564,03/08/2026,Kiran V.,Tea masala 150 g,2,210,420
1565,03/08/2026,Meera N.,Black pepper 250 g,1,310,310
1566,04/08/2026,Corner Table,Garam masala 200 g,2,240,480
1567,04/08/2026,Manoj R.,Tea masala 150 g,1,210,210
1567,04/08/2026,Manoj R.,Garam masala 200 g,1,240,240
1568,05/08/2026,Joseph S.,Cloves 100 g,1,260,260
1569,05/08/2026,Reena R.,Black pepper 250 g,1,310,310
1569,05/08/2026,Reena R.,Garam masala 200 g,2,240,480
1569,05/08/2026,Reena R.,Turmeric 500 g,1,180,180
1570,06/08/2026,Joseph T.,Black pepper 250 g,1,310,310
1571,06/08/2026,Little Oven Bakery,Cardamom 100 g,5,420,2100
1571,06/08/2026,Little Oven Bakery,"Gift box, 6 spices",4,890,3560
1572,06/08/2026,Tara S.,Garam masala 200 g,2,240,480
1572,06/08/2026,Tara S.,Cardamom 100 g,2,420,840
1573,08/08/2026,The Lunch Room,Turmeric 500 g,5,180,900
1573,08/08/2026,The Lunch Room,Garam masala 200 g,4,240,960
1574,09/08/2026,Hiba S.,Cloves 100 g,1,260,260
1574,09/08/2026,Hiba S.,Turmeric 500 g,2,180,360
1575,09/08/2026,Sameer M.,Black pepper 250 g,1,310,310
1576,10/08/2026,Blue Lamp Cafe,Tea masala 150 g,5,210,1050
1576,10/08/2026,Blue Lamp Cafe,Cloves 100 g,2,260,520
1576,10/08/2026,Blue Lamp Cafe,Black pepper 250 g,2,310,620
1577,10/08/2026,Paper Boat Cafe,Garam masala 200 g,7,240,1680
1577,10/08/2026,Paper Boat Cafe,Black pepper 250 g,3,310,930
1577,10/08/2026,Paper Boat Cafe,Turmeric 500 g,2,180,360
1578,11/08/2026,Kiran N.,Tea masala 150 g,1,210,210
1579,11/08/2026,Tara P.,Turmeric 500 g,2,180,360
1579,11/08/2026,Tara P.,Cloves 100 g,1,260,260
1580,12/08/2026,Nisha T.,Turmeric 500 g,2,180,360
1581,13/08/2026,Nisha V.,Tea masala 150 g,2,210,420
1582,13/08/2026,Ravi P.,Cinnamon sticks 100 g,2,160,320
1582,13/08/2026,Ravi P.,Tea masala 150 g,2,210,420
1583,14/08/2026,Sunday Bakehouse,Tea masala 150 g,5,210,1050
1584,14/08/2026,Tidewater Kitchen,Garam masala 200 g,5,240,1200
1584,14/08/2026,Tidewater Kitchen,Turmeric 500 g,4,180,720
1584,14/08/2026,Tidewater Kitchen,Black pepper 250 g,7,310,2170
1585,15/08/2026,Kiran P.,Turmeric 500 g,1,180,180
1586,15/08/2026,Leena K.,Tea masala 150 g,1,210,210
1586,15/08/2026,Leena K.,Cloves 100 g,2,260,520
1587,15/08/2026,Old Pier Diner,Cinnamon sticks 100 g,4,160,640
1587,15/08/2026,Old Pier Diner,Garam masala 200 g,3,240,720
1587,15/08/2026,Old Pier Diner,Black pepper 250 g,5,310,1550
1588,15/08/2026,Rain Tree Restaurant,"Gift box, 6 spices",2,890,1780
1588,15/08/2026,Rain Tree Restaurant,Cloves 100 g,3,260,780
1588,15/08/2026,Rain Tree Restaurant,Cardamom 100 g,7,420,2940
1589,15/08/2026,Tom M.,Garam masala 200 g,1,240,240
1590,15/08/2026,Vivek N.,Cardamom 100 g,1,420,420
1590,15/08/2026,Vivek N.,Black pepper 250 g,2,310,620
1591,16/08/2026,Six Spoons,Turmeric 500 g,3,180,540
1591,16/08/2026,Six Spoons,Cinnamon sticks 100 g,4,160,640
1591,16/08/2026,Six Spoons,Cloves 100 g,3,260,780
1592,17/08/2026,Zara T.,Garam masala 200 g,1,240,240
1593,19/08/2026,Naveen N.,Black pepper 250 g,2,310,620
1594,20/08/2026,Fathima S.,Cinnamon sticks 100 g,2,160,320
1594,20/08/2026,Fathima S.,Cardamom 100 g,2,420,840
1594,20/08/2026,Fathima S.,"Gift box, 6 spices",1,890,890
1595,21/08/2026,Arjun K.,Cardamom 100 g,2,420,840
1595,21/08/2026,Arjun K.,Garam masala 200 g,2,240,480
1596,21/08/2026,Blue Lamp Cafe,Garam masala 200 g,7,240,1680
1596,21/08/2026,Blue Lamp Cafe,Turmeric 500 g,6,180,1080
1597,21/08/2026,Rahul V.,Tea masala 150 g,1,210,210
1598,22/08/2026,Corner Table,Cloves 100 g,6,260,1560
1598,22/08/2026,Corner Table,Black pepper 250 g,5,310,1550
1598,22/08/2026,Corner Table,Tea masala 150 g,3,210,630
1599,22/08/2026,Sameer N.,Cardamom 100 g,2,420,840
1599,22/08/2026,Sameer N.,Turmeric 500 g,2,180,360
1599,22/08/2026,Sameer N.,Cinnamon sticks 100 g,1,160,160
1600,22/08/2026,Vivek R.,Garam masala 200 g,1,240,240
1600,22/08/2026,Vivek R.,Turmeric 500 g,2,180,360
1601,23/08/2026,Manoj K.,"Gift box, 6 spices",2,890,1780
1602,24/08/2026,Ajay T.,Black pepper 250 g,2,310,620
1602,24/08/2026,Ajay T.,Cardamom 100 g,2,420,840
1603,24/08/2026,Asha P.,Cinnamon sticks 100 g,1,160,160
1603,24/08/2026,Asha P.,Black pepper 250 g,1,310,310
1604,25/08/2026,Hiba V.,Cloves 100 g,1,260,260
1604,25/08/2026,Hiba V.,Tea masala 150 g,1,210,210
1605,25/08/2026,Little Oven Bakery,Garam masala 200 g,5,240,1200
1606,26/08/2026,Kiran V.,Garam masala 200 g,2,240,480
1606,26/08/2026,Kiran V.,Cinnamon sticks 100 g,1,160,160
1607,27/08/2026,Asha V.,Turmeric 500 g,2,180,360
1607,27/08/2026,Asha V.,Tea masala 150 g,1,210,210
1608,27/08/2026,Sunday Bakehouse,Tea masala 150 g,4,210,840
1609,28/08/2026,Joseph M.,Tea masala 150 g,1,210,210
1609,28/08/2026,Joseph M.,Turmeric 500 g,1,180,180
1610,28/08/2026,Sameer R.,Turmeric 500 g,2,180,360
1611,29/08/2026,Meera N.,Tea masala 150 g,1,210,210
1611,29/08/2026,Meera N.,Cardamom 100 g,1,420,420
1612,29/08/2026,Nisha N.,Tea masala 150 g,1,210,210
1612,29/08/2026,Nisha N.,Garam masala 200 g,1,240,240
1612,29/08/2026,Nisha N.,Turmeric 500 g,1,180,180
1613,30/08/2026,Tara S.,Tea masala 150 g,2,210,420
1614,31/08/2026,Six Spoons,Black pepper 250 g,6,310,1860
1614,31/08/2026,Six Spoons,Cardamom 100 g,5,420,2100
1615,31/08/2026,Tom N.,Black pepper 250 g,2,310,620
1616,01/09/2026,Nisha K.,"Gift box, 6 spices",1,890,890
1616,01/09/2026,Nisha K.,Cinnamon sticks 100 g,2,160,320
1617,01/09/2026,Tara V.,Cardamom 100 g,1,420,420
1618,01/09/2026,The Lunch Room,Cardamom 100 g,5,420,2100
1619,02/09/2026,Rain Tree Restaurant,Turmeric 500 g,6,180,1080
1619,02/09/2026,Rain Tree Restaurant,Cloves 100 g,4,260,1040
1619,02/09/2026,Rain Tree Restaurant,Cardamom 100 g,7,420,2940
1620,03/09/2026,Imran V.,Garam masala 200 g,1,240,240
1620,03/09/2026,Imran V.,Cardamom 100 g,2,420,840
1621,04/09/2026,Joseph K.,Garam masala 200 g,1,240,240
1622,05/09/2026,Arjun M.,"Gift box, 6 spices",2,890,1780
1622,05/09/2026,Arjun M.,Garam masala 200 g,2,240,480
1623,05/09/2026,Blue Lamp Cafe,Black pepper 250 g,3,310,930
1624,05/09/2026,Old Pier Diner,Black pepper 250 g,7,310,2170
1624,05/09/2026,Old Pier Diner,Turmeric 500 g,5,180,900
1625,05/09/2026,Tidewater Kitchen,Cinnamon sticks 100 g,2,160,320
1625,05/09/2026,Tidewater Kitchen,Turmeric 500 g,6,180,1080
1626,05/09/2026,Tom M.,Cardamom 100 g,2,420,840
1626,05/09/2026,Tom M.,Garam masala 200 g,1,240,240
1627,08/09/2026,Corner Table,Cardamom 100 g,6,420,2520
1627,08/09/2026,Corner Table,Turmeric 500 g,3,180,540
1627,08/09/2026,Corner Table,Black pepper 250 g,4,310,1240
1628,08/09/2026,Tara N.,"Gift box, 6 spices",1,890,890
1628,08/09/2026,Tara N.,Cardamom 100 g,2,420,840
1629,09/09/2026,Ajay T.,Turmeric 500 g,1,180,180
1630,09/09/2026,Nisha T.,Black pepper 250 g,1,310,310
1631,10/09/2026,Kiran T.,Tea masala 150 g,2,210,420
1632,11/09/2026,Hiba S.,Black pepper 250 g,2,310,620
1633,12/09/2026,Sameer M.,Turmeric 500 g,2,180,360
1633,12/09/2026,Sameer M.,Garam masala 200 g,1,240,240
1633,12/09/2026,Sameer M.,Cinnamon sticks 100 g,2,160,320
1634,14/09/2026,Sunday Bakehouse,Black pepper 250 g,6,310,1860
1634,14/09/2026,Sunday Bakehouse,Cardamom 100 g,3,420,1260
1635,15/09/2026,Little Oven Bakery,Cinnamon sticks 100 g,6,160,960
1636,16/09/2026,Ajay R.,Garam masala 200 g,2,240,480
1637,16/09/2026,Meera N.,Garam masala 200 g,1,240,240
1637,16/09/2026,Meera N.,Cloves 100 g,1,260,260
1638,16/09/2026,Six Spoons,"Gift box, 6 spices",5,890,4450
1639,16/09/2026,Vivek N.,Cloves 100 g,2,260,520
1639,16/09/2026,Vivek N.,Garam masala 200 g,1,240,240
1639,16/09/2026,Vivek N.,Cinnamon sticks 100 g,1,160,160
1640,17/09/2026,Nisha V.,Black pepper 250 g,1,310,310
1640,17/09/2026,Nisha V.,Cloves 100 g,1,260,260
1641,18/09/2026,Old Pier Diner,Black pepper 250 g,2,310,620
1641,18/09/2026,Old Pier Diner,Tea masala 150 g,4,210,840
1641,18/09/2026,Old Pier Diner,Garam masala 200 g,4,240,960
1642,18/09/2026,Rahul V.,Cloves 100 g,1,260,260
1642,18/09/2026,Rahul V.,Cinnamon sticks 100 g,2,160,320
1643,19/09/2026,Ravi P.,Black pepper 250 g,1,310,310
1644,20/09/2026,,Cinnamon sticks 100 g,1,160,160
1645,20/09/2026,Blue Lamp Cafe,Cinnamon sticks 100 g,3,160,480
1646,20/09/2026,Naveen N.,Black pepper 250 g,1,310,310
1647,21/09/2026,Kiran N.,Garam masala 200 g,1,240,240
1647,21/09/2026,Kiran N.,"Gift box, 6 spices",1,890,890
1647,21/09/2026,Kiran N.,Turmeric 500 g,1,180,180
1648,22/09/2026,Leena K.,Cardamom 100 g,2,420,840
1649,23/09/2026,Corner Table,Cardamom 100 g,3,420,1260
1650,23/09/2026,Rain Tree Restaurant,Cinnamon sticks 100 g,5,160,800
1650,23/09/2026,Rain Tree Restaurant,Garam masala 200 g,2,240,480
1651,24/09/2026,Zara T.,Cinnamon sticks 100 g,1,160,160
1652,26/09/2026,Arjun K.,Black pepper 250 g,2,310,620
1653,26/09/2026,Tom N.,Cardamom 100 g,1,420,420
1653,26/09/2026,Tom N.,Black pepper 250 g,1,310,310
1654,27/09/2026,Six Spoons,Black pepper 250 g,6,310,1860
1655,27/09/2026,Sunday Bakehouse,Tea masala 150 g,6,210,1260
1656,28/09/2026,Hiba V.,Cinnamon sticks 100 g,1,160,160
1656,28/09/2026,Hiba V.,Turmeric 500 g,2,180,360
1656,28/09/2026,Hiba V.,Cloves 100 g,1,260,260
1657,29/09/2026,Blue Lamp Cafe,Garam masala 200 g,5,240,1200
1657,29/09/2026,Blue Lamp Cafe,Black pepper 250 g,3,310,930
1657,29/09/2026,Blue Lamp Cafe,Turmeric 500 g,3,180,540
1658,29/09/2026,Nisha N.,Black pepper 250 g,1,310,310
1659,29/09/2026,Tom M.,Garam masala 200 g,1,240,240
1660,30/09/2026,Fathima P.,Black pepper 250 g,1,310,310
1661,01/10/2026,Tara V.,Cardamom 100 g,1,420,420
1661,01/10/2026,Tara V.,Cloves 100 g,1,260,260
1662,02/10/2026,Joseph M.,Garam masala 200 g,1,240,240
1663,02/10/2026,Joseph S.,Black pepper 250 g,1,310,310
1664,03/10/2026,Imran V.,Black pepper 250 g,1,310,310
1664,03/10/2026,Imran V.,Cardamom 100 g,2,420,840
1665,04/10/2026,Meera N.,Turmeric 500 g,1,180,180
1666,04/10/2026,Sameer R.,Garam masala 200 g,1,240,240
1666,04/10/2026,Sameer R.,Black pepper 250 g,1,310,310
1667,05/10/2026,Little Oven Bakery,Cinnamon sticks 100 g,7,160,1120
1667,05/10/2026,Little Oven Bakery,Black pepper 250 g,3,310,930
1667,05/10/2026,Little Oven Bakery,Turmeric 500 g,5,180,900
1668,05/10/2026,Nisha T.,Black pepper 250 g,2,310,620
1669,05/10/2026,Rahul V.,Cinnamon sticks 100 g,1,160,160
1669,05/10/2026,Rahul V.,Cardamom 100 g,1,420,420
1670,05/10/2026,Tidewater Kitchen,"Gift box, 6 spices",7,890,6230
1670,05/10/2026,Tidewater Kitchen,Black pepper 250 g,6,310,1860
1670,05/10/2026,Tidewater Kitchen,Tea masala 150 g,3,210,630
1671,06/10/2026,Kiran V.,Cardamom 100 g,1,420,420
1671,06/10/2026,Kiran V.,Black pepper 250 g,1,310,310
1672,06/10/2026,Tara P.,Cardamom 100 g,2,420,840
1672,06/10/2026,Tara P.,Tea masala 150 g,2,210,420
1673,06/10/2026,Vivek R.,Cardamom 100 g,1,420,420
1673,06/10/2026,Vivek R.,Garam masala 200 g,2,240,480
1674,07/10/2026,Hiba S.,Tea masala 150 g,1,210,210
1675,07/10/2026,Joseph K.,Cinnamon sticks 100 g,2,160,320
1675,07/10/2026,Joseph K.,Black pepper 250 g,1,310,310
1676,07/10/2026,Old Pier Diner,Garam masala 200 g,7,240,1680
1677,08/10/2026,Ajay T.,Garam masala 200 g,2,240,480
1677,08/10/2026,Ajay T.,"Gift box, 6 spices",1,890,890
1678,08/10/2026,Vivek N.,Black pepper 250 g,2,310,620
1679,09/10/2026,Rain Tree Restaurant,Cinnamon sticks 100 g,6,160,960
1680,10/10/2026,,Cloves 100 g,1,260,260
1681,10/10/2026,Tara N.,Cinnamon sticks 100 g,2,160,320
1681,10/10/2026,Tara N.,Garam masala 200 g,2,240,480
1682,11/10/2026,Corner Table,Turmeric 500 g,4,180,720
1682,11/10/2026,Corner Table,Cinnamon sticks 100 g,6,160,960
1682,11/10/2026,Corner Table,Black pepper 250 g,5,310,1550
1683,11/10/2026,Six Spoons,Garam masala 200 g,5,240,1200
1683,11/10/2026,Six Spoons,Cloves 100 g,6,260,1560
1684,12/10/2026,Divya N.,Garam masala 200 g,1,240,240
1685,12/10/2026,Naveen N.,Cloves 100 g,2,260,520
1685,12/10/2026,Naveen N.,Cardamom 100 g,2,420,840
1686,12/10/2026,Sunday Bakehouse,Cardamom 100 g,5,420,2100
1687,13/10/2026,,Cinnamon sticks 100 g,1,160,160
1688,13/10/2026,Dev N.,Cloves 100 g,2,260,520
1688,13/10/2026,Dev N.,Cardamom 100 g,1,420,420
1688,13/10/2026,Dev N.,Cinnamon sticks 100 g,2,160,320
1689,13/10/2026,Fathima S.,Turmeric 500 g,1,180,180
1690,14/10/2026,Tom M.,"Gift box, 6 spices",2,890,1780
1691,16/10/2026,Kiran T.,Cinnamon sticks 100 g,1,160,160
1692,16/10/2026,Manoj K.,Black pepper 250 g,1,310,310
1692,16/10/2026,Manoj K.,"Gift box, 6 spices",1,890,890
1693,18/10/2026,Blue Lamp Cafe,Turmeric 500 g,5,180,900
1693,18/10/2026,Blue Lamp Cafe,Cardamom 100 g,5,420,2100
1693,18/10/2026,Blue Lamp Cafe,Garam masala 200 g,6,240,1440
1694,18/10/2026,Joseph N.,"Gift box, 6 spices",1,890,890
1694,18/10/2026,Joseph N.,Turmeric 500 g,2,180,360
1695,20/10/2026,Arjun K.,Garam masala 200 g,1,240,240
1696,20/10/2026,Priya T.,Cardamom 100 g,1,420,420
1697,20/10/2026,Ravi P.,Turmeric 500 g,2,180,360
1698,21/10/2026,Manoj P.,Cinnamon sticks 100 g,2,160,320
1699,21/10/2026,Rain Tree Restaurant,Tea masala 150 g,5,210,1050
1699,21/10/2026,Rain Tree Restaurant,Garam masala 200 g,4,240,960
1700,22/10/2026,Leena K.,Cloves 100 g,2,260,520
1700,22/10/2026,Leena K.,Black pepper 250 g,2,310,620
1701,22/10/2026,Sameer M.,Cardamom 100 g,2,420,840
1702,23/10/2026,Old Pier Diner,Cardamom 100 g,7,420,2940
1703,24/10/2026,Ajay T.,Cardamom 100 g,1,420,420
1704,24/10/2026,Six Spoons,Cardamom 100 g,4,420,1680
1705,25/10/2026,Corner Table,Cardamom 100 g,4,420,1680
1705,25/10/2026,Corner Table,Cinnamon sticks 100 g,3,160,480
1705,25/10/2026,Corner Table,"Gift box, 6 spices",5,890,4450
1706,25/10/2026,Meera N.,Cardamom 100 g,2,420,840
1707,25/10/2026,Nisha V.,Turmeric 500 g,2,180,360
1708,26/10/2026,Hiba S.,Black pepper 250 g,2,310,620
1708,26/10/2026,Hiba S.,Cardamom 100 g,2,420,840
1708,26/10/2026,Hiba S.,Garam masala 200 g,2,240,480
1709,26/10/2026,Joseph R.,Garam masala 200 g,2,240,480
1710,26/10/2026,Sunday Bakehouse,Black pepper 250 g,6,310,1860
1711,26/10/2026,Tidewater Kitchen,Garam masala 200 g,2,240,480
1711,26/10/2026,Tidewater Kitchen,Cinnamon sticks 100 g,4,160,640
1711,26/10/2026,Tidewater Kitchen,Black pepper 250 g,3,310,930
1712,27/10/2026,Little Oven Bakery,Cardamom 100 g,5,420,2100
1712,27/10/2026,Little Oven Bakery,Black pepper 250 g,5,310,1550
1712,27/10/2026,Little Oven Bakery,Cinnamon sticks 100 g,6,160,960
1713,28/10/2026,Joseph S.,Cloves 100 g,2,260,520
1713,28/10/2026,Joseph S.,Cinnamon sticks 100 g,2,160,320
1714,28/10/2026,Nisha K.,Garam masala 200 g,2,240,480
1715,29/10/2026,Blue Lamp Cafe,Cloves 100 g,2,260,520
1716,29/10/2026,Hiba V.,Black pepper 250 g,1,310,310
1716,29/10/2026,Hiba V.,Garam masala 200 g,1,240,240
1716,29/10/2026,Hiba V.,Turmeric 500 g,2,180,360
1717,30/10/2026,Tom N.,Garam masala 200 g,1,240,240
1717,30/10/2026,Tom N.,Turmeric 500 g,2,180,360
1717,30/10/2026,Tom N.,Cloves 100 g,1,260,260
1718,31/10/2026,,Cinnamon sticks 100 g,1,160,160
1719,01/11/2026,Kiran N.,Cardamom 100 g,2,420,840
1720,02/11/2026,Ajay R.,Garam masala 200 g,1,240,240
1720,02/11/2026,Ajay R.,Cloves 100 g,2,260,520
1720,02/11/2026,Ajay R.,Black pepper 250 g,1,310,310
1721,03/11/2026,Old Pier Diner,Black pepper 250 g,3,310,930
1721,03/11/2026,Old Pier Diner,Cardamom 100 g,3,420,1260
1722,04/11/2026,Arjun M.,Black pepper 250 g,1,310,310
1723,04/11/2026,Nisha T.,Turmeric 500 g,2,180,360
1723,04/11/2026,Nisha T.,Garam masala 200 g,1,240,240
1723,04/11/2026,Nisha T.,Cloves 100 g,2,260,520
1724,04/11/2026,Sameer R.,Black pepper 250 g,2,310,620
1725,06/11/2026,Nisha N.,Cinnamon sticks 100 g,1,160,160
1725,06/11/2026,Nisha N.,Cloves 100 g,2,260,520
1726,06/11/2026,Ravi P.,Garam masala 200 g,1,240,240
1727,06/11/2026,Six Spoons,Cinnamon sticks 100 g,7,160,1120
1727,06/11/2026,Six Spoons,Garam masala 200 g,5,240,1200
1727,06/11/2026,Six Spoons,Cloves 100 g,6,260,1560
1728,06/11/2026,Tom M.,Turmeric 500 g,2,180,360
1729,07/11/2026,Zara T.,Cardamom 100 g,2,420,840
1729,07/11/2026,Zara T.,Black pepper 250 g,2,310,620
1730,08/11/2026,Arjun R.,Cloves 100 g,2,260,520
1731,08/11/2026,Asha M.,Garam masala 200 g,2,240,480
1732,09/11/2026,Corner Table,Garam masala 200 g,3,240,720
1733,09/11/2026,Little Oven Bakery,Garam masala 200 g,6,240,1440
1733,09/11/2026,Little Oven Bakery,Cloves 100 g,3,260,780
1734,09/11/2026,Sunday Bakehouse,Cardamom 100 g,3,420,1260
1734,09/11/2026,Sunday Bakehouse,Garam masala 200 g,7,240,1680
1734,09/11/2026,Sunday Bakehouse,Cinnamon sticks 100 g,6,160,960
1735,10/11/2026,Rahul V.,Cinnamon sticks 100 g,2,160,320
1735,10/11/2026,Rahul V.,Cloves 100 g,2,260,520
1736,10/11/2026,Vivek N.,Turmeric 500 g,1,180,180
1737,11/11/2026,Arjun K.,Cinnamon sticks 100 g,1,160,160
1737,11/11/2026,Arjun K.,Tea masala 150 g,2,210,420
1737,11/11/2026,Arjun K.,Turmeric 500 g,2,180,360
1738,11/11/2026,Manoj N.,Black pepper 250 g,1,310,310
1738,11/11/2026,Manoj N.,Turmeric 500 g,1,180,180
1739,11/11/2026,Rain Tree Restaurant,Garam masala 200 g,6,240,1440
1739,11/11/2026,Rain Tree Restaurant,Turmeric 500 g,6,180,1080
1740,11/11/2026,Tara V.,Cloves 100 g,1,260,260
1740,11/11/2026,Tara V.,Black pepper 250 g,1,310,310
1741,12/11/2026,Ajay T.,Cinnamon sticks 100 g,1,160,160
1742,12/11/2026,Anjali V.,"Gift box, 6 spices",1,890,890
1743,12/11/2026,Tidewater Kitchen,Cinnamon sticks 100 g,6,160,960
1743,12/11/2026,Tidewater Kitchen,Garam masala 200 g,7,240,1680
1744,13/11/2026,Blue Lamp Cafe,Cardamom 100 g,6,420,2520
1744,13/11/2026,Blue Lamp Cafe,Cloves 100 g,4,260,1040
1745,13/11/2026,Hiba S.,Garam masala 200 g,1,240,240
1746,14/11/2026,Naveen N.,Cinnamon sticks 100 g,1,160,160
1747,15/11/2026,Imran V.,Cloves 100 g,1,260,260
1747,15/11/2026,Imran V.,Garam masala 200 g,1,240,240
1748,15/11/2026,Sameer M.,Cardamom 100 g,2,420,840
1749,16/11/2026,Joseph K.,Garam masala 200 g,2,240,480
1750,17/11/2026,Vivek R.,Turmeric 500 g,1,180,180
1750,17/11/2026,Vivek R.,Garam masala 200 g,1,240,240
1751,18/11/2026,Corner Table,Cardamom 100 g,7,420,2940
1752,18/11/2026,Hiba V.,Black pepper 250 g,1,310,310
1753,18/11/2026,Sunday Bakehouse,Garam masala 200 g,4,240,960
1753,18/11/2026,Sunday Bakehouse,"Gift box, 6 spices",3,890,2670
1753,18/11/2026,Sunday Bakehouse,Cardamom 100 g,2,420,840
1754,19/11/2026,Little Oven Bakery,"Gift box, 6 spices",6,890,5340
1755,19/11/2026,Six Spoons,Cloves 100 g,7,260,1820
1755,19/11/2026,Six Spoons,Garam masala 200 g,7,240,1680
1756,20/11/2026,Joseph M.,Black pepper 250 g,2,310,620
1757,20/11/2026,Kiran V.,Black pepper 250 g,1,310,310
1757,20/11/2026,Kiran V.,Cloves 100 g,2,260,520
1758,20/11/2026,Naveen K.,Black pepper 250 g,2,310,620
1759,22/11/2026,Kiran T.,Garam masala 200 g,1,240,240
1759,22/11/2026,Kiran T.,Black pepper 250 g,1,310,310
1759,22/11/2026,Kiran T.,Cardamom 100 g,2,420,840
1760,23/11/2026,Meera N.,Cardamom 100 g,1,420,420
1761,23/11/2026,Tara N.,Garam masala 200 g,1,240,240
1762,24/11/2026,Blue Lamp Cafe,Cardamom 100 g,4,420,1680
1762,24/11/2026,Blue Lamp Cafe,Turmeric 500 g,5,180,900
1762,24/11/2026,Blue Lamp Cafe,Black pepper 250 g,5,310,1550
1763,24/11/2026,Joseph V.,Garam masala 200 g,2,240,480
1763,24/11/2026,Joseph V.,Cardamom 100 g,1,420,420
1764,24/11/2026,Old Pier Diner,Cinnamon sticks 100 g,7,160,1120
1764,24/11/2026,Old Pier Diner,Cloves 100 g,7,260,1820
1764,24/11/2026,Old Pier Diner,Cardamom 100 g,7,420,2940
1765,24/11/2026,Tom M.,Black pepper 250 g,2,310,620
1765,24/11/2026,Tom M.,"Gift box, 6 spices",1,890,890
1766,25/11/2026,Rain Tree Restaurant,Tea masala 150 g,6,210,1260
1766,25/11/2026,Rain Tree Restaurant,Cloves 100 g,7,260,1820
1767,26/11/2026,Fathima P.,Garam masala 200 g,2,240,480
1767,26/11/2026,Fathima P.,Black pepper 250 g,2,310,620
1768,29/11/2026,Leena K.,Garam masala 200 g,1,240,240
`;
