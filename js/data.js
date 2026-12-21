/* PHUC PC — ORIGINAL DATA MIGRATION
   PC component names, component prices, Shopee URLs, build lists, FPS database,
   GPU recognition and FPS fallback rules are migrated from the supplied index.html.
   Customer-facing names are shortened only at render time; the original fullName
   is always used to match componentPrices and shopeeLinks.
*/
(() => {
const componentPrices = {
    
"H61 LỖI 1 USB SHOP XUANBAOPC":200000,
"H61 SHOP LKMT SG":184000,
"H61 ITX 17X17 SHOP PIN LINH KIEN MAY TINH":270000,
"H81 LỖI 1-2 USB KV.PC":230000,
"H81 SOCKET XẤU + 1 RAM SHOP BÃO PC":200000,
"H81 SHOP NGOCROI":277000,
"ASROCK H81-DGS SHOP HOANGHIEPCOMPUTER":214000,
"H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X":336000,
"PRIME H110M2/FPT SHOP NGOCROI1611_SHOP":422000,
"H110 SHOP BK COMPUTER":412000,
"H110 RAM LAPTOP DDR3":356000,
"H310 RAM LAPTOP DDR3":488000,
"H310 LỖI 2-3 USB CÓ NVME SHOP BÃO PC":549000,
"ASROCK H310CM-HDV SHOP PHUKIENVIETNAM":422000,
"H310 SHOP NGOCROI":487000,
"H370 + I5 9600 SHOP PHUONG_279":2100000,
"H410 SHOP NGOCROI":455000,
"H510 SHOP DANGQUYEN COMPUTER":570000,
"GIGABYTE H510M H + I3 10105F SHOP I_N56ULCJJ":1750000,
"GIGABYTE H610M D2H DDR4 SHOP LINH KIEN PC 2HANDLAND":850000,
"A320 SHOP LINHKIENVIETNAM":650000,
"A320 ĐÃ QUA SỬA CHỮA SHOP NEKO PC":429000,
"X99 DDR3 SHOP XEON THANH HÓA":667000,
"X99 DDR4 SHOP VI TÍNH GIA PHÁT 232":603000,



"I5 2500 SHOP SAM PC":159000,
"I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36":382000,
"E3 1220 V5 SHOP GUYOUNG COMPUTER":257000,
"E3 1230 V5 SHOP GUYOUNG COMPUTER":274000,
"I5 6500 SHOP HAITRIEUCOMPUTER":390000,
"I5 6600 SHOP MT-HAITRIEU":520000,
"I5 6600 SHOP MÁY TÍNH LHP":382000,
"I3 8100 SHOP ANH THƯ PC":456000,
"I3 8300 SHOP ANH THƯ PC":496000,
"I3 9100 SHOP ANH THƯ PC":639000,
"I3 9100F SHOP ANH THƯ PC":496000,
"I3 9100F SHOP BẢO AN TECH SHOP":435000,
"I5 9500 SHOP ANH THƯ PC":1558000,
"I3 10100 SHOP GLB STORE":1864000,
"I3 10105 SHOP BÃO PC":1955000,
"I3 10100F SHOP BÃO PC":1360000,
"I3 10105F SHOP BÃO PC":1400000,
"I5 10400 SHOP HAITRIEUCOMPUTER":2280000,
"I3 12100F SHOP GEARS01":1856000,


"Ryzen 3 2200G SHOP PC88DX":520000,
"Ryzen 5 2600 SHOP XEON THANH HÓA":800000,
"E5 2673 V3 SHOP THƯƠNG KHUNG":295000,
"E5 2676 V3 SHOP THƯƠNG KHUNG":328000,
"E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT":209000,


"TẢN STOCK INTEL SHOP TINHOCANHSANGVIET":30000,
"TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC":70000,
"TẢN COOLER MASTER HYPER 212 LE SHOP KHOHANGCONGNGHE.":170000,
"TẢN MÁY BỘ SHOP LINH_KIEN_PC_LAPTOP_CU!!":46000,
"TẢN A200 PLUS SHOP ĐỨC ANH COMPUTER SÀI GÒN":91000,
"TẢN ID-COOLING SE-903-XT BLACK SHOP HOÀNG HÀ PC":160000,
"TẢN A220 SHOP VI TÍNH GIA PHÁT 232":98000,
"TẢN K400 SHOP ĐỨC ANH COMPUTER":200000,
"TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND":184000,
"TẢN CR1000 SHOP ĐỨC ANH COMPUTER":278000,
"TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE":75000,
"TẢN K400 SHOP MPCG SHOP":200000,
"TẢN CR1000 SHOP MPCG SHOP":278000,
"TẢN CR1000 CŨ SHOP LINH PHỤ KIỆN HÀ NỘI":205000,




"4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH":110000,
"2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH":210000,
"8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2":320000,
"8GB DDR3 KHÔNG TẢN BUS 1600 SHOP LINH_KIEN_PC_LAPTOP_CU!!":319000,
"2X8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2":620000,


"4GB DDR3 CÓ TẢN SHOP LKMT SG":127000,
"2X4GB DDR3 CÓ TẢN SHOP LKMT SG":230000,
"8GB DDR3 CÓ TẢN SHOP GIÓ PC2":310000,
"2X8GB DDR3 CÓ TẢN SHOP GIÓ PC2":630000,



"4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ":400000,
"2X4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ":750000,
"8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM":750000,
"8GB DDR4 GSKILL BUSS 2666 SHOP PC_LAPTOPS":800000,
"2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM":1400000,
"8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC":720000,
"2X8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC":1400000,
"16GB DDR4 KHÔNG TẢN SHOP TINIPC":1800000,


"4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM":400000,
"2X4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM":760000,
"8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN":760000,
"KINGMAX 8GB DDR4 ZEUS BUS 2400 SHOP NGUYENHAINAM15102016":800000,
"2X8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN":1560000,
"2X8GB DDR4/2666 KLLISRE SHOP XSTAR STORE HN":1758000,
"8GB DDR4 CÓ TẢN SHOP ANH THƯ PC":750000,
"2X8GB DDR4 CÓ TẢN SHOP ANH THƯ PC":1670000,
"16GB DDR4 CÓ TẢN SHOP NGUYENANHPC":1900000,


"4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":400000,
"2X4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":760000,
"8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":780000,
"2X8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":1670000,
"16GB DDR4 AMD KHÔNG TẢN SHOP TINIPC":1800000,


"4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":430000,
"2X4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":760000,
"8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":790000,
"2X8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":1700000,
"16GB DDR4 AMD CÓ TẢN SHOP NGUYENANHPC":1800000,


"4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":98000,
"2X4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":180000,
"8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":250000,
"2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":500000,
"16GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":550000,



"4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":400000,
"2X4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":760000,
"8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":1100000,
"2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":1700000,
"16GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":1800000,




"GTS 450 1G D5 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36":390000,
"GTX 560 1G D5 SHOP TEACHCARE":450000,
"GTX 650 1G D5 SHOP CUCVANGGIAHUNG":500000,
"GTX 660 2G D5 SHOP RACHGIATECH":717000,
"GTX 760 2G D5 SHOP TAI2443":1000000,
"GTX 770 2G D5 SHOP MAYTINHCB":948000,
"GTX 950 2G D5 1FAN SHOP TOANVOHONG":1100000,
"GTX 950 2G D5 1FAN SHOP RACHGIATECH":970000,
"GTX 960 2G D5 SHOP QUYETTIEN COMPUTER":1150000,
"GTX 960 2G D5 SHOP TOANVOHONG":1250000,
"GTX 970 4G D5 SHOP LKMT SG":1470000,
"GTX 1060 3G D5 SHOP STAR-PC":1700000,
"GALAX GTX 1060 3G D5 SHOP HOANGHIEPCOMPUTER":1650000,
"GTX 1060 6G D5 SHOP LKLAPTOPPCCU":2300000,
"CMP 30HX":680000,
"CMP 40HX":1000000,
"P104-100":500000,


"SSD SATA 60GB SHOP LINHKIENCU68":240000,
"SSD SATA 120GB SK80% SHOP MÁY TÍNH QUÂN QUANG":290000,
"SSD SATA 120GB SK80% SHOP ĐỒ CÔNG NGHỆ THÔNG MINH":294000,
"SSD SATA 128GB SK89% SHOP KV.PC":285000,
"SSD SATA 128GB SK90% SHOP SHOPCUACHIN":290000,
"SSD SATA 120/128GB SK100% SHOP NAMPHONG LAB":290000,
"SSD SATA 128GB NGẪU NHIÊN SHOP ANH THƯ COMPUTER":290000,
"SSD SATA 120GB SK80% SHOP VŨ SỈ LINH KIỆN PC 50N 74Y":300000,
"SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN":318000,
"SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE":265000,
"SSD SATA 120GB SK95% SHOP LINH KIỆT ĐIỆN TỬ SHOP_36":285000,
"SSD SATA 128GB TRM SK99% SHOP SHOPCUACHIN":290000,
"SSD SATA 240GB EEKOO SHOP PHỤ KIỆN 5T":600000,
"SSD SATA 256GB LEXAR NS100 SHOP LADOO STORE":487000,


"HDD LAPTOP 250GB SK100% SHOP BACHKHOA":80000,
"HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC":80000,
"HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI":200000,


"NGUỒN CORSAIR VS450 SHOP TRỌNG TÍN PC":400000,
"NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN":276000,
"NGUỒN XIGMATEK X-POWER III 450 SHOP TIN HỌC ĐÔNG ANH":405000,
"NGUỒN ANTEC ATOM ZEN 450W SHOP TẤN PHÁT AD":438000,
"NGUỒN ECO INFINITY 450W SHOP LINH KIỆN 2ND STORE":328000,
"NGUỒN MIK S-POWER 500W":290000,
"NGUỒN CYCLONE II SERIES SHOP MÁY TÍNH MINH HUY":300000,
"NGUỒN HUNTKEY 500W SHOP BẢO QUỐC LÊ COMPUTER":329000,
"NGUỒN SILVER STONE 500W ST50F-ESB SHOP SẾU SHOP":357000,
"NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC":350000,
"NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM":323000,
"NGUỒN FPS HEXA 500W SHOP LINH KIỆN 2ND STORE":320000,
"NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE.":323000,
"NGUỒN FPS SAGA 500W SHOP TIN HỌC THÀNH MINH":320000,
"NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH":352000,
"NGUỒN MSI MAG A500N-H 500W SHOP MPCG SHOP":513000,
"NGUỒN AC550 FR 550W SHOP NGUYỄN VŨ STORE":580000,
"NGUỒN GAMDIAS AURA GP550 550W SHOP NGUYỄN VŨ STORE":490000,
"NGUỒN KENOO 650W":380000,
"NGUỒN AC550 FR 550W SHOP NGỌC TUYỀN COMPUTER (NTC)":569000,


"ĐẾ BẮT MAIN":20000,
"CASE VSP V2896 SHOP BLACKSHEEP COMPUTER":160000,
"CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG":150000,
"CASE ATX GIPCO SHOP SAOBACKINHDOANH":165000,
"CASE M-ATX GLOWY G803 KÍNH MỜ SHOP THANH_LÝ_MÁY_TÍNH":180000,
"CASE XIGMATEK XS-19-MATX SHOP PHÚC LÂM COMPUTER":150000,
"CASE XIGMATEK AQUA MS SHOP MPCG SHOP":321000,
"CASE HUNTKEY S900 BLACK SHOP BLACKSHEEP COMPUTER":321000,
"CASE XIGMATEK STAR 3F SHOP MINHPHUONGPC":376000,
"CASE XIGMATEK STAR 3F 4 FAN SHOP BLACKSHEEP COMPUTER":456000,
}

const shopeeLinks = {
    

    
    "H61 LỖI 1 USB SHOP XUANBAOPC": "https://s.shopee.vn/8AWOTkNREN",
    "H61 SHOP LKMT SG": "https://s.shopee.vn/5q8ThTWByG",
    "H81 LỖI 1-2 USB KV.PC": "https://s.shopee.vn/5LCD6ZhFMZ",
    "H81 SOCKET XẤU + 1 RAM SHOP BÃO PC": "https://s.shopee.vn/50ZMhyqUzW",
    "H81 SHOP NGOCROI": "https://s.shopee.vn/30oIKJjCgV",
    "ASROCK H81-DGS SHOP HOANGHIEPCOMPUTER":"https://s.shopee.vn/1gJNRFKcHR",
    "H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X": "https://s.shopee.vn/5VVdIyIKMj",
    "PRIME H110M2/FPT SHOP NGOCROI1611_SHOP":"https://s.shopee.vn/9V2GIf5TtP",
    "H110 SHOP BK COMPUTER": "https://s.shopee.vn/1Lg4LKNxHJ",
    "H110 RAM LAPTOP DDR3": "https://s.shopee.vn/6VOAUtYDyg",
    "H310 RAM LAPTOP DDR3": "https://s.shopee.vn/9pecT5kFTO",
    "ASROCK H310CM-HDV SHOP PHUKIENVIETNAM":"https://s.shopee.vn/80DSVm8r3O",
    "H310 LỖI 2-3 USB CÓ NVME SHOP BÃO PC": "https://s.shopee.vn/1BMe9BGHub",
    "H310 SHOP NGOCROI": "https://s.shopee.vn/60Rtu4soEI",
    "H370 + I5 9600 SHOP PHUONG_279": "https://s.shopee.vn/5fp3VTpY7p",
    "H410 SHOP NGOCROI": "https://s.shopee.vn/4fwWJgApof",
    "H510 SHOP DANGQUYEN COMPUTER": "https://s.shopee.vn/qjnkeGIGQ",
    "GIGABYTE H610M D2H DDR4 SHOP LINH KIEN PC 2HANDLAND": "https://s.shopee.vn/2LZWKan90b",


    
    "A320 SHOP LINHKIENVIETNAM": "https://s.shopee.vn/2LYbYF2mE7",
    "A320 ĐÃ QUA SỬA CHỮA SHOP NEKO PC": "https://s.shopee.vn/9V1m5QxE4f",


    
    "X99 DDR3 SHOP XEON THANH HÓA": "https://s.shopee.vn/2LYbYHNy37",
    "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232": "https://s.shopee.vn/9AOvgqwnFl",
    "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232": "https://s.shopee.vn/AUuJHJRXAX",

    

    
// ========================================
// H61 — LGA1155 — INTEL GEN 2/3
// ========================================

    
    "I5 2500 SHOP SAM PC": "https://s.shopee.vn/6VOAW4UJGA",
    

    // Xeon dùng trên một số main H61 tùy BIOS
    

    // ========================================
    // H81 — LGA1150 — INTEL GEN 4
    // ========================================

   
    "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36": "https://s.shopee.vn/4fwWKk5D6h",
    

    // ========================================
    // H110 — LGA1151 — INTEL GEN 6/7
    // ========================================
    "E3 1220 V5 SHOP GUYOUNG COMPUTER": "https://s.shopee.vn/1gIulnh3L9",

    // Gen 6 — Skylake
    
    "I5 6500 SHOP HAITRIEUCOMPUTER": "https://s.shopee.vn/2gBRx971WD",
    "I5 6600 SHOP MT-HAITRIEU": "https://s.shopee.vn/W6xNAg0vG",
    "I5 6600 SHOP MÁY TÍNH LHP":"https://s.shopee.vn/5LChL0yfL9",
   

    // Pentium
    
    // Celeron
    

    // ========================================
    // H310 — LGA1151 — INTEL GEN 8/9
    // ========================================

    // Gen 8
    "I3 8100 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    "I3 8300 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
   

    // Gen 9
    "I3 9100 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    "I3 9100F SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    "I3 9100F SHOP BẢO AN TECH SHOP":"https://s.shopee.vn/3g4TLp74dX",
    "I3 9300": "LINK_SHOPEE",
    "I3 9350K": "LINK_SHOPEE",

    
    "I5 9500 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    

    // Pentium
    

    // Celeron
    

    // ========================================
    // H510 — LGA1200 — INTEL GEN 10/11
    // ========================================

    // Gen 10
    "I3 10100 SHOP GLB STORE": "https://s.shopee.vn/5LCD8A7AsV",
    "I3 10105 SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    "I3 10100F SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    "I3 10100 SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    

    "I5 10400 SHOP HAITRIEUCOMPUTER": "https://s.shopee.vn/6AlK7mNyt5",
    

    // Gen 11
    "I3 10105 SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    "I3 10105F SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",

    // Gen 12
    "I3 12100F SHOP GEARS01": "https://s.shopee.vn/60SohLahrl",
   

    // Pentium
   

    // Celeron
    


        
        
        // ========================================
    // A320 — AM4 — AMD
    // ========================================

    // Ryzen 1000
   

    // Ryzen 2000
    "Ryzen 3 2200G SHOP PC88DX": "https://s.shopee.vn/1Lg4NI5TIc",
   
    "Ryzen 5 2600 SHOP XEON THANH HÓA": "https://s.shopee.vn/1Lg4NJDnZC",
    

    // Ryzen 3000
   

    // Ryzen 4000G
   
    // Ryzen 5000
    

    
    "E5 2673 V3 SHOP THƯƠNG KHUNG": "https://s.shopee.vn/8KpoiCRAVP",
    "E5 2676 V3 SHOP THƯƠNG KHUNG": "https://s.shopee.vn/8KpoiCRAVP",
    "E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT": "https://s.shopee.vn/7VGhigkmO3",

    
    "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET": "https://s.shopee.vn/3qNPM02c66",
    "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC": "https://s.shopee.vn/1VzUZjO5NO",
    "TẢN MÁY BỘ SHOP LINH_KIEN_PC_LAPTOP_CU!!":"https://s.shopee.vn/5AtFbhklE7",
    "TẢN A200 PLUS SHOP ĐỨC ANH COMPUTER SÀI GÒN": "https://s.shopee.vn/2qUsAC8V3K",
    "TẢN COOLER MASTER HYPER 212 LE SHOP KHOHANGCONGNGHE.":"https://s.shopee.vn/70KvJxtyog",
    "TẢN A220 SHOP VI TÍNH GIA PHÁT 232": "https://s.shopee.vn/6L4kKds5h6",
    "TẢN K400 SHOP ĐỨC ANH COMPUTER": "https://s.shopee.vn/1qcKyNqKEt",
    "TẢN ID-COOLING SE-903-XT BLACK SHOP HOÀNG HÀ PC":"https://s.shopee.vn/7pu2JcTIPQ",
    "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND": "https://s.shopee.vn/1Agn3mT6B",
    "TẢN CR1000 SHOP ĐỨC ANH COMPUTER": "https://s.shopee.vn/8AWOW2Acmf",
    "TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE": "https://s.shopee.vn/7KxHWYcQve",
    "TẢN K400 SHOP MPCG SHOP":"https://s.shopee.vn/9fLIes7L28",
    "TẢN CR1000 SHOP MPCG SHOP":"https://s.shopee.vn/1LgAjX4t5d",
    "TẢN CR1000 CŨ SHOP LINH PHỤ KIỆN HÀ NỘI":"https://s.shopee.vn/6fiVUa2U9s",
    

    
    
    
    
    "4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH": "https://s.shopee.vn/9zy2htvFPQ",
    "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH": "https://s.shopee.vn/9zy2htvFPQ",
    "8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2": "https://s.shopee.vn/50ZMklmGfd",
    "8GB DDR3 KHÔNG TẢN BUS 1600 SHOP LINH_KIEN_PC_LAPTOP_CU!!":"https://s.shopee.vn/9KioZN8UoW",
    "2X8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2": "https://s.shopee.vn/50ZMklmGfd",

    
    "4GB DDR3 CÓ TẢN SHOP LKMT SG": "https://s.shopee.vn/2LYbZsvsVu",
    "2X4GB DDR3 CÓ TẢN SHOP LKMT SG": "https://s.shopee.vn/2LYbZsvsVu",
    "8GB DDR3 CÓ TẢN SHOP GIÓ PC2": "https://s.shopee.vn/8fSf7XpzgD",
    "2X8GB DDR3 CÓ TẢN SHOP GIÓ PC2": "https://s.shopee.vn/8fSf7XpzgD",
    
    
    
    "4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ": "https://s.shopee.vn/4fwWMFYoAX",
    "2X4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ": "https://s.shopee.vn/4fwWMFYoAX",
    "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "8GB DDR4 GSKILL BUSS 2666 SHOP PC_LAPTOPS":"https://s.shopee.vn/1LgYZgLjsf",
    "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/3B7iZa2LYc",
    "2X8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/3B7iZa2LYc",
    "16GB DDR4 KHÔNG TẢN SHOP TINIPC": "https://s.shopee.vn/6VOAXjG41B",

    
    "4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "2X4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN": "https://s.shopee.vn/3qNPMz7G5o",
    "KINGMAX 8GB DDR4 ZEUS BUS 2400 SHOP NGUYENHAINAM15102016":"https://s.shopee.vn/7AeLWHXUdO",
    "2X8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN": "https://s.shopee.vn/3qNPMz7G5o",
    "8GB DDR4 CÓ TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/LnXCYvUzw",
    "2X8GB DDR4 CÓ TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/LnXCYvUzw",
    "2X8GB DDR4/2666 KLLISRE SHOP XSTAR STORE HN": "https://s.shopee.vn/7fb2gQTL5y",
    "16GB DDR4 CÓ TẢN SHOP NGUYENANHPC": "https://s.shopee.vn/7VGhjkTOps",

    
    
    "4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "2X4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "2X8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "16GB DDR4 AMD KHÔNG TẢN SHOP TINIPC": "https://s.shopee.vn/70KR9CzxBy",

    
    "4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/7ptY8krq8B", 
    "2X4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/7ptY8krq8B",  
    "8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/BU70gSjaQ", 
    "2X8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/BU70gSjaQ", 
    "16GB DDR4 AMD CÓ TẢN SHOP NGUYENANHPC": "https://s.shopee.vn/3g3zB81wcu",

    
    
    "4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/4qFwZKiTwZ",
    "2X4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/4qFwZKiTwZ",
    "8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/80CyLB1ZpR",
    "2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/80CyLB1ZpR",
    "16GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/80CyLB1ZpR",

    
    "4GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "2X4GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",  
    "8GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw", 
    "2X8GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",  
    "16GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",

     
     
    "4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/40gpaEBF8S",
    "2X4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/40gpaEBF8S",
    "8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/1VzUbebbz5",
    "2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/1VzUbebbz5",
    "16GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/1VzUbebbz5",

        
    "4GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "2X4GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "8GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "2X8GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "16GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",

    
    
    // ===== NVIDIA 400 SERIES =====
    
    "GTS 450 1G D5 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36": "https://s.shopee.vn/60Rtxxxc72",

   

    // ===== NVIDIA 500 SERIES =====
   

    
    "GTX 560 1G D5 SHOP TEACHCARE": "https://s.shopee.vn/5fp3ZN2Buv",
   

    // ===== NVIDIA 600 SERIES =====
   

    "GTX 650 1G D5 SHOP CUCVANGGIAHUNG": "https://s.shopee.vn/9AOvjobx2D",
   
    "GTX 650 Ti BOOST 2G D5": "LINK_SHOPEE",
    "GTX 660 2G D5 SHOP RACHGIATECH": "https://s.shopee.vn/2BFBOy6fEt",
    

        // ===== NVIDIA GT =====
    

    // ===== NVIDIA GTX 700 =====
    
    "GTX 760 2G D5 SHOP TAI2443": "https://s.shopee.vn/6AlKAKmDie",
    "GTX 770 2G D5 SHOP MAYTINHCB":"https://s.shopee.vn/BUbBQXL54",
    

    // ===== NVIDIA GTX 900 =====
    "GTX 950 2G D5 1FAN SHOP TOANVOHONG": "https://s.shopee.vn/W6xPwSlj8",
    "GTX 950 2G D5 1FAN SHOP RACHGIATECH": "https://s.shopee.vn/8fSf8xOtzr",
    "GTX 960 2G D5 SHOP QUYETTIEN COMPUTER": "https://s.shopee.vn/7ptY9SDnCT",
    "GTX 960 2G D5 SHOP TOANVOHONG":"https://s.shopee.vn/6q1V7niSEW",
    
    "GTX 970 4G D5 SHOP LKMT SG": "https://s.shopee.vn/7fa7xA0H3F",
   

    // ===== NVIDIA GTX 10 =====
   
    "GTX 1060 3G D5 SHOP STAR-PC": "https://s.shopee.vn/9fLCKr17nR",
    "GALAX GTX 1060 3G D5 SHOP HOANGHIEPCOMPUTER": "https://s.shopee.vn/7fb2gRC1Wy",
    "GTX 1060 6G D5 SHOP LKLAPTOPPCCU": "https://s.shopee.vn/8KpokPbY3e",
   

    "CMP 30HX": "https://s.shopee.vn/1gIuoF3Vwd",
    "CMP 40HX": "LINK_SHOPEE",
    "P104-100": "https://s.shopee.vn/4qFwa4dr6q",

    

    // ===== NVIDIA GTX 16 =====
   

    // ===== NVIDIA RTX 20 =====
    

    // ===== NVIDIA RTX 30 =====
    

    // ===== NVIDIA RTX 40 =====
   
    // ===== NVIDIA RTX 50 =====
   

    
    // ===== AMD RADEON HD 4000 =====
    

    // ===== AMD RADEON HD 5000 =====
   

    // ===== AMD RADEON HD 6000 =====
    

    // ===== AMD R7 =====
    

    // ===== AMD R9 =====
   

    // ===== AMD RX 400 =====
    

    // ===== AMD RX 500 =====
   

    // ===== AMD RX 5000 =====
    

    // ===== AMD RX 6000 =====
    

    // ===== AMD RX 7000 =====
    

    // ===== AMD RX 9000 =====
    

    
    "SSD SATA 60GB SHOP LINHKIENCU68": "https://s.shopee.vn/30oIOzqy9z",
    "SSD SATA 120GB SK80% SHOP MÁY TÍNH QUÂN QUANG": "https://s.shopee.vn/9fLCLIDB9N",
    "SSD SATA 120GB SK80% SHOP ĐỒ CÔNG NGHỆ THÔNG MINH":"https://s.shopee.vn/2gBwA9gep6",
    "SSD SATA 128GB SK89% SHOP KV.PC": "https://s.shopee.vn/6q10y6D2jc",
    "SSD SATA 120/128GB SK100% SHOP NAMPHONG LAB":"https://s.shopee.vn/7faaaKJBFB",
    "SSD SATA 128GB NGẪU NHIÊN SHOP ANH THƯ COMPUTER": "https://s.shopee.vn/1AgpYMMPA",
    "SSD SATA 128GB SK90% SHOP SHOPCUACHIN":"https://s.shopee.vn/7fac7Df9a8",
    "SSD SATA 120GB SK80% SHOP VŨ SỈ LINH KIỆN PC 50N 74Y": "https://s.shopee.vn/AUuJKrZjag",
    "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN": "https://s.shopee.vn/AKat8ZIMmP",
    "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE": "https://s.shopee.vn/40gpawIySh",
    "SSD SATA 120GB SK95% SHOP LINH KIỆT ĐIỆN TỬ SHOP_36": "https://s.shopee.vn/9AOvkRmayy",
    "SSD SATA 128GB TRM SK99% SHOP SHOPCUACHIN": "https://s.shopee.vn/9AOvkSYa15",
    "SSD SATA 240GB EEKOO SHOP PHỤ KIỆN 5T": "https://s.shopee.vn/9AOvkT83KV",
    "SSD SATA 256GB LEXAR NS100 SHOP LADOO STORE": "https://s.shopee.vn/7fb2gRg8Nw",

    
    "HDD LAPTOP 250GB SK100% SHOP BACHKHOA": "https://s.shopee.vn/W6xQeJraC",
    "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC": "https://s.shopee.vn/6L4kNNs632",

    
    "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI": "https://s.shopee.vn/4fwWOKhGOC",


    
    "NGUỒN CORSAIR VS450 SHOP TRỌNG TÍN PC": "https://s.shopee.vn/20vlDipMvL",
    "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN": "https://s.shopee.vn/8KpolNKnx5",
    "NGUỒN XIGMATEK X-POWER III 450 SHOP TIN HỌC ĐÔNG ANH": "https://s.shopee.vn/BU72NvTI8",
    "NGUỒN ANTEC ATOM ZEN 450W SHOP TẤN PHÁT AD": "https://s.shopee.vn/60Rtz7Q86o",
    "NGUỒN ECO INFINITY 450W SHOP LINH KIỆN 2ND STORE": "https://s.shopee.vn/5LCDBuNB3N",
    "NGUỒN MIK S-POWER 500W": "https://s.shopee.vn/9zy2kVeClE",
    "NGUỒN SILVER STONE 500W ST50F-ESB SHOP SẾU SHOP":"https://s.shopee.vn/50ZpPSNVQM",
    "NGUỒN CYCLONE II SERIES SHOP MÁY TÍNH MINH HUY": "https://s.shopee.vn/3VkZ0eWccm",
    "NGUỒN HUNTKEY 500W SHOP BẢO QUỐC LÊ COMPUTER": "https://s.shopee.vn/7AdrNOvi7K",
    "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC": "https://s.shopee.vn/70KRBIDuP1",
    "NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM": "https://s.shopee.vn/gQNdXlvZi",
    "NGUỒN FPS HEXA 500W SHOP LINH KIỆN 2ND STORE": "https://s.shopee.vn/7KxHZrrRu3",
    "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE.": "https://s.shopee.vn/3B7icHaHtd",
    "NGUỒN FPS SAGA 500W SHOP TIN HỌC THÀNH MINH": "https://s.shopee.vn/4LJg0R4Dfa",
    "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH": "https://s.shopee.vn/4LJg0R4Dfa",
    "NGUỒN MSI MAG A500N-H 500W SHOP MPCG SHOP": "https://s.shopee.vn/40gpbq4Ocp",
    "NGUỒN AC550 FR 550W SHOP NGUYỄN VŨ STORE":"https://s.shopee.vn/gQrmMrvLH",
    "NGUỒN GAMDIAS AURA GP550 550W SHOP NGUYỄN VŨ STORE":"https://s.shopee.vn/Lo1NsTLO7",
    "NGUỒN KENOO 650W": "https://s.shopee.vn/9V1m9xKAVY",
    "NGUỒN AC550 FR 550W SHOP NGỌC TUYỀN COMPUTER (NTC)": "https://s.shopee.vn/50aHVYfqSq",

    
    "ĐẾ BẮT MAIN": "https://s.shopee.vn/AUuJLzK6hl",
    "CASE VSP V2896 SHOP BLACKSHEEP COMPUTER": "https://s.shopee.vn/7VGhmUhm0r",
    "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG": "https://s.shopee.vn/20vlEPbi9w",
    "CASE M-ATX GLOWY G803 KÍNH MỜ SHOP THANH_LÝ_MÁY_TÍNH":"https://s.shopee.vn/6VOdCEM4AV",
    "CASE ATX GIPCO SHOP SAOBACKINHDOANH": "https://s.shopee.vn/9fLCMVtxXY",
    "CASE XIGMATEK XS-19-MATX SHOP PHÚC LÂM COMPUTER": "https://s.shopee.vn/1gIupou2Pg",
    "CASE XIGMATEK AQUA MS SHOP MPCG SHOP":"https://s.shopee.vn/9Kiq6Ixhec",
    "CASE HUNTKEY S900 BLACK SHOP BLACKSHEEP COMPUTER":"https://s.shopee.vn/4LKA9EoCwS",
    "CASE XIGMATEK STAR 3F 4 FAN SHOP BLACKSHEEP COMPUTER":"https://s.shopee.vn/1BbYNvJVE",
}

const buildsSource = {

    1: [
         {
            name: "Chính Đạo",
            price: "1.180.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "H81 SHOP NGOCROI"],
                ["CPU", "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "1.200.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                ["Mainboard", "H61 SHOP LKMT SG"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "GTS 450 1G D5 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Tà Đạo P104 - 100",
            price: "2.350.000đ",
            badge: "🎮 GAMING",
            parts: [
                ["Mainboard", "H61 SHOP LKMT SG"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "P104-100"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Tà Đạo 30HX",
            price: "1.600.000đ",
            badge: "🎮 GAMING",
            parts: [
                ["Mainboard", "H61 LỖI 1 USB SHOP XUANBAOPC"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "CMP 30HX"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }

       

       
    ],


    2: [
        {
            name: "Game Ổn",
            price: "2.000.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "H61 LỖI 1 USB SHOP XUANBAOPC"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN MIK S-POWER 500W"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Tà Đạo 30HX",
            price: "2.350.000đ",
            badge: "🎮 GAMING",
            parts: [
                ["Mainboard", "H81 LỖI 1-2 USB KV.PC"],
                ["CPU", "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN ECO INFINITY 450W SHOP LINH KIỆN 2ND STORE"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "2.350.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                ["Mainboard", "ASROCK H81-DGS SHOP HOANGHIEPCOMPUTER"],
                ["CPU", "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["Tản", "TẢN MÁY BỘ SHOP LINH_KIEN_PC_LAPTOP_CU!!"],
                ["RAM", "8GB DDR3 KHÔNG TẢN BUS 1600 SHOP LINH_KIEN_PC_LAPTOP_CU!!"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 120/128GB SK100% SHOP NAMPHONG LAB"],
                ["Nguồn", "NGUỒN SILVER STONE 500W ST50F-ESB SHOP SẾU SHOP"],
                ["Case", "CASE M-ATX GLOWY G803 KÍNH MỜ SHOP THANH_LÝ_MÁY_TÍNH"]
            ]
        },

         
         {
            name: "AMD",
            price: "2.600.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "A320 SHOP LINHKIENVIETNAM"],
                ["CPU", "Ryzen 3 2200G SHOP PC88DX"],
                ["Tản", "TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE"],
                ["RAM", "8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }
   
],


    3: [
        {
            name: "Tà Đạo 30HX",
            price: "3.100.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X"],
                ["CPU", "I5 6500 SHOP HAITRIEUCOMPUTER"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "3.150.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "H110 SHOP BK COMPUTER"],
                ["CPU", "I5 6500 SHOP HAITRIEUCOMPUTER"],
                ["Tản", "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "3.150.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "PRIME H110M2/FPT SHOP NGOCROI1611_SHOP"],
                ["CPU", "I5 6600 SHOP MÁY TÍNH LHP"],
                ["Tản", "TẢN ID-COOLING SE-903-XT BLACK SHOP HOÀNG HÀ PC"],
                ["RAM", "8GB DDR4 GSKILL BUSS 2666 SHOP PC_LAPTOPS"],
                ["VGA", "GTX 960 2G D5 SHOP TOANVOHONG"],
                ["SSD", "SSD SATA 120GB SK80% SHOP ĐỒ CÔNG NGHỆ THÔNG MINH"],
                ["Nguồn", "NGUỒN GAMDIAS AURA GP550 550W SHOP NGUYỄN VŨ STORE"],
                ["Case", "CASE HUNTKEY S900 BLACK SHOP BLACKSHEEP COMPUTER"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "3.150.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "ASROCK H310CM-HDV SHOP PHUKIENVIETNAM"],
                ["CPU", "I3 9100F SHOP BẢO AN TECH SHOP"],
                ["Tản", "TẢN COOLER MASTER HYPER 212 LE SHOP KHOHANGCONGNGHE."],
                ["RAM", "KINGMAX 8GB DDR4 ZEUS BUS 2400 SHOP NGUYENHAINAM15102016"],
                ["VGA", "GTX 770 2G D5 SHOP MAYTINHCB"],
                ["SSD", "SSD SATA 128GB SK90% SHOP SHOPCUACHIN"],
                ["Nguồn", "NGUỒN AC550 FR 550W SHOP NGUYỄN VŨ STORE"],
                ["Case", "CASE XIGMATEK AQUA MS SHOP MPCG SHOP"]
            ]
        },

         {
            name: "X99",
            price: "3.160.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR3 SHOP XEON THANH HÓA"],
                ["CPU", "E5 2676 V3 SHOP THƯƠNG KHUNG"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE."],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "X99",
            price: "3.160.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR3 SHOP XEON THANH HÓA"],
                ["CPU", "E5 2676 V3 SHOP THƯƠNG KHUNG"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 760 2G D5 SHOP TAI2443"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE."],
                ["Case", "CASE XIGMATEK XS-19-MATX SHOP PHÚC LÂM COMPUTER"]
            ]
        },

        
         {
            name: "CPU Mod",
            price: "3.250.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H110 SHOP BK COMPUTER"],
                ["CPU", "E3 1220 V5 SHOP GUYOUNG COMPUTER"],
                ["Tản", "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 950 2G D5 1FAN SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN FPS SAGA 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Tà Đạo 30HX",
            price: "3.800.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H310 LỖI 2-3 USB CÓ NVME SHOP BÃO PC"],
                ["CPU", "I3 8100 SHOP ANH THƯ PC"],
                ["Tản", "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB TRM SK99% SHOP SHOPCUACHIN"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
         {
            name: "AMD",
            price: "3.800.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "A320 SHOP LINHKIENVIETNAM"],
                ["CPU", "Ryzen 5 2600 SHOP XEON THANH HÓA"],
                ["Tản", "TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE"],
                ["RAM", "8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN CYCLONE II SERIES SHOP MÁY TÍNH MINH HUY"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }
        
       
    ],


    4: [
        {
            name: "Chính Đạo",
            price: "4.200.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I3 9100F SHOP ANH THƯ PC"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 950 2G D5 1FAN SHOP TOANVOHONG"],
                ["SSD", "SSD SATA 128GB SK89% SHOP KV.PC"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "4.200.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X"],
                ["CPU", "I5 6600 SHOP MT-HAITRIEU"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 1060 3G D5 SHOP STAR-PC"],
                ["SSD", "SSD SATA 240GB EEKOO SHOP PHỤ KIỆN 5T"],
                ["Nguồn", "NGUỒN MSI MAG A500N-H 500W SHOP MPCG SHOP"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "4.200.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I3 9100F SHOP ANH THƯ PC"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 1060 3G D5 SHOP STAR-PC"],
                ["SSD", "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },
         {
            name: "Tà Đạo 30HX",
            price: "4.750.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I5 9500 SHOP ANH THƯ PC"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE."],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "X99",
            price: "4.830.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232"],
                ["CPU", "E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB SK89% SHOP KV.PC"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },

        {
            name: "Tà Đạo 30HX",
            price: "4.750.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I3 9100 SHOP ANH THƯ PC"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 120GB SK95% SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }
        
    ],


    5: [
         {
            name: "X99",
            price: "4.830.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232"],
                ["CPU", "E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 960 2G D5 SHOP QUYETTIEN COMPUTER"],
                ["SSD", "SSD SATA 128GB SK89% SHOP KV.PC"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },
        {
            name: "Tà Đạo 30HX",
            price: "5.000.000đ",
            parts: [
                 ["Mainboard", "H410 SHOP NGOCROI"],
                ["CPU", "I3 10100 SHOP GLB STORE"],
                ["Tản", "TẢN A200 PLUS SHOP ĐỨC ANH COMPUTER SÀI GÒN"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB NGẪU NHIÊN SHOP ANH THƯ COMPUTER"],
                ["Nguồn", "NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM"],
                ["Case", "CASE VSP V2896 SHOP BLACKSHEEP COMPUTER"]
            ]
        },

       
    ],


    6: [
        {
            name: "Chính Đạo",
            price: "6.000.000đ",
            parts: [
                ["Mainboard", "H510 SHOP DANGQUYEN COMPUTER"],
                ["CPU", "I3 10105F SHOP BÃO PC"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 1060 3G D5 SHOP STAR-PC"],
                ["SSD", "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE ATX GIPCO SHOP SAOBACKINHDOANH"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "6.000.000đ",
            parts: [
                ["Mainboard", "H510 SHOP DANGQUYEN COMPUTER"],
                ["CPU", "I5 10400 SHOP HAITRIEUCOMPUTER"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC"],
                ["Case", "CASE ATX GIPCO SHOP SAOBACKINHDOANH"]
            ]
        }
    ],

   
    7: [
        {
            name: "Gaming Hiệu Năng",
            price: "7.684.000đ",
            badge: "🔥 CẤU HÌNH PC ỔN ĐỊNH",
            parts: [
                ["Mainboard", "GIGABYTE H610M D2H DDR4 SHOP LINH KIEN PC 2HANDLAND"],
                ["CPU", "I3 12100F SHOP GEARS01"],
                ["Tản", "TẢN CR1000 CŨ SHOP LINH PHỤ KIỆN HÀ NỘI"],
                ["RAM", "2X8GB DDR4/2666 KLLISRE SHOP XSTAR STORE HN"],
                ["VGA", "GALAX GTX 1060 3G D5 SHOP HOANGHIEPCOMPUTER"],
                ["SSD", "SSD SATA 256GB LEXAR NS100 SHOP LADOO STORE"],
                ["Nguồn", "NGUỒN AC550 FR 550W SHOP NGỌC TUYỀN COMPUTER (NTC)"],
                ["Case", "CASE XIGMATEK STAR 3F 4 FAN SHOP BLACKSHEEP COMPUTER"]
            ]
        }
    ]

}

const fpsDatabase = {

    

    "CMP 30HX": {

    valorant: [180, 150, 120],
    lol: [220, 180, 150],
    minecraft: [180, 150, 120],
    minecraftShader: [90, 65, 45],
    deltaforce: [75, 55, 40],
    cs2: [120, 95, 75],
    genshin: [80, 60, 45],
    honkai: [75, 55, 40],
    wukong: [35, 27, 20],

    freefire: [120, 100, 80],
    wuthering: [35, 27, 20],
    callofduty: [40, 30, 22],
    roblox: [160, 140, 120]

},

    "GTX 960 2G D5": {

    valorant: [170, 140, 110],
    lol: [200, 165, 135],
    minecraft: [160, 130, 100],
    minecraftShader: [70, 50, 35],
    deltaforce: [55, 42, 32],
    cs2: [100, 80, 60],
    genshin: [65, 50, 38],
    honkai: [60, 45, 35],
    wukong: [25, 20, 15],

    freefire: [110, 90, 70],
    wuthering: [30, 23, 17],
    callofduty: [32, 25, 18],
    roblox: [145, 125, 105]

},

    "GTX 950 2G D5": {

    valorant: [160, 125, 95],
    lol: [180, 150, 120],
    minecraft: [145, 115, 90],
    minecraftShader: [60, 43, 30],
    deltaforce: [45, 34, 25],
    cs2: [90, 70, 55],
    genshin: [55, 42, 32],
    honkai: [50, 38, 28],
    wukong: [22, 17, 13],

    freefire: [100, 80, 60],
    wuthering: [25, 19, 14],
    callofduty: [27, 21, 16],
    roblox: [130, 110, 90]

},

    "GTX 660 2G D5": {

    valorant: [140, 110, 85],
    lol: [160, 135, 110],
    minecraft: [125, 100, 75],
    minecraftShader: [50, 35, 25],
    deltaforce: [38, 29, 22],
    cs2: [70, 55, 42],
    genshin: [45, 35, 27],
    honkai: [42, 32, 24],
    wukong: [18, 14, 10],

    freefire: [85, 68, 52],
    wuthering: [20, 15, 11],
    callofduty: [22, 17, 13],
    roblox: [115, 95, 78]

},

    "GTS 450": {

    valorant: [85, 65, 50],
    lol: [100, 85, 70],
    minecraft: [75, 60, 48],
    minecraftShader: [30, 22, 16],
    deltaforce: [20, 16, 12],
    cs2: [40, 32, 25],
    genshin: [25, 19, 14],
    honkai: [23, 18, 13],
    wukong: [10, 8, 6],

    freefire: [55, 42, 32],
    wuthering: [12, 9, 7],
    callofduty: [14, 10, 7],
    roblox: [80, 65, 52]

},

    "GT 730 2GB": {

    valorant: [65, 50, 38],
    lol: [80, 65, 50],
    minecraft: [60, 48, 38],
    minecraftShader: [25, 18, 13],
    deltaforce: [15, 11, 8],
    cs2: [30, 24, 18],
    genshin: [20, 15, 11],
    honkai: [18, 14, 10],
    wukong: [8, 6, 4],

    freefire: [45, 35, 27],
    wuthering: [8, 6, 4],
    callofduty: [10, 8, 6],
    roblox: [65, 52, 42]

},

    "Vega 8": {

    valorant: [90, 70, 50],
    lol: [110, 90, 70],
    minecraft: [80, 65, 50],
    minecraftShader: [35, 26, 18],
    deltaforce: [25, 19, 14],
    cs2: [45, 35, 25],
    genshin: [30, 23, 17],
    honkai: [28, 21, 16],
    wukong: [10, 8, 6],

    freefire: [60, 48, 36],
    wuthering: [15, 11, 8],
    callofduty: [15, 11, 8],
    roblox: [90, 72, 58]

}

}

const fpsGames = [

    {
        id: "valorant",
        name: "Valorant",
        icon: "images/valorant.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "lol",
        name: "Liên Minh Huyền Thoại",
        icon: "images/lol.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "minecraft",
        name: "Minecraft",
        icon: "images/minecraft.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "minecraftShader",
        name: "Minecraft + Shader",
        icon: "images/minecraft.png",
        description: "Shader nhẹ / vừa / nặng"
    },

    {
        id: "deltaforce",
        name: "Delta Force",
        icon: "images/deltaforce.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "cs2",
        name: "Counter-Strike 2",
        icon: "images/cs2.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "genshin",
        name: "Genshin Impact",
        icon: "images/genshin.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "honkai",
        name: "Honkai: Star Rail",
        icon: "images/honkai.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "wukong",
        name: "Black Myth: Wukong",
        icon: "images/wukong.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "freefire",
        name: "Free Fire",
        icon: "images/freefire.png",
        description: "Giả lập — Low / Medium / High"
    },

    {
        id: "wuthering",
        name: "Wuthering Waves",
        icon: "images/wuthering.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "callofduty",
        name: "Call of Duty",
        icon: "images/callofduty.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "roblox",
        name: "Roblox",
        icon: "images/roblox.png",
        description: "1080p — Low / Medium / High"
    }

]

const phucExtraGames=[
{
    id: "fortnite",
    name: "Fortnite",
    icon: "images/fortnite.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "gta5",
    name: "GTA V",
    icon: "images/gta5.png",
    description: "1080p — Normal / High / Very High"
},
{
    id: "apex",
    name: "Apex Legends",
    icon: "images/apex.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "dota2",
    name: "Dota 2",
    icon: "images/dota2.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "eldenring",
    name: "Elden Ring",
    icon: "images/eldenring.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "rocketleague",
    name: "Rocket League",
    icon: "images/rocketleague.png",
    description: "1080p — Low / Medium / High"
}
]

const phucExtraFPS={
"CMP 30HX":{fortnite:[150,120,90],gta5:[110,90,70],apex:[125,100,78],dota2:[170,140,115],eldenring:[42,35,28],rocketleague:[180,150,120]},
"GTX 960 2G D5":{fortnite:[125,100,76],gta5:[88,70,55],apex:[105,82,64],dota2:[145,120,98],eldenring:[35,29,23],rocketleague:[150,125,100]},
"GTX 950 2G D5":{fortnite:[110,88,66],gta5:[75,60,47],apex:[88,70,54],dota2:[125,105,85],eldenring:[30,25,20],rocketleague:[130,108,86]},
"GTX 660 2G D5":{fortnite:[90,72,55],gta5:[62,50,39],apex:[70,56,43],dota2:[105,88,72],eldenring:[26,21,17],rocketleague:[110,92,74]},
"GTS 450":{fortnite:[48,38,30],gta5:[35,28,22],apex:[38,30,23],dota2:[62,50,40],eldenring:[15,12,9],rocketleague:[70,56,44]},
"GT 730 2GB":{fortnite:[36,28,21],gta5:[27,21,16],apex:[29,23,18],dota2:[48,39,31],eldenring:[10,8,6],rocketleague:[58,46,36]},
"Vega 8":{fortnite:[58,45,34],gta5:[40,32,25],apex:[45,36,28],dota2:[70,57,45],eldenring:[17,14,11],rocketleague:[75,60,48]}
}

Object.keys(phucExtraFPS).forEach(gpu => {
    if (!fpsDatabase[gpu]) fpsDatabase[gpu] = {};
    Object.assign(fpsDatabase[gpu], phucExtraFPS[gpu]);
});

(function addGTX770FPSReference(){
    const source = fpsDatabase["GTX 960 2G D5"];
    if (!source) return;
    const target = {};
    Object.keys(source).forEach(gameID => {
        const values = source[gameID];
        if (Array.isArray(values)) target[gameID] = values.map(value => Math.max(5, Math.round(value * 0.92)));
    });
    fpsDatabase["GTX 770 2G D5"] = target;
})();

const phucFPSGpuFallback = {

    "GTX 560 1G D5": { source:"GTS 450", scale:1.10 },
    "GTX 650 1G D5": { source:"GTS 450", scale:1.00 },
    "GTX 660 2G D5": { source:"GTX 950 2G D5", scale:.78 },

    "GTX 750 2G D5": { source:"GT 730 2GB", scale:1.18 },
    "GTX 750 Ti 2G D5": { source:"GTX 660 2G D5", scale:.92 },
    "GTX 760 2G D5": { source:"GTX 950 2G D5", scale:.92 },
    "GTX 770 2G D5": { source:"GTX 950 2G D5", scale:1.08 },
    "GTX 780 3G D5": { source:"GTX 960 2G D5", scale:1.02 },

    "GTX 970 4G D5": { source:"GTX 960 2G D5", scale:1.25 },
    "GTX 980 4G D5": { source:"GTX 960 2G D5", scale:1.40 },
    "GTX 980 Ti 6G D5": { source:"GTX 960 2G D5", scale:1.58 },

    "GTX 1050 2G D5": { source:"GTX 960 2G D5", scale:1.00 },
    "GTX 1050 Ti 4G D5": { source:"GTX 960 2G D5", scale:1.10 },
    "GTX 1060 3G D5": { source:"GTX 960 2G D5", scale:1.28 },
    "GTX 1060 6G D5": { source:"GTX 960 2G D5", scale:1.40 },

    "GTX 1630 4G D6": { source:"GTX 960 2G D5", scale:1.00 },
    "GTX 1650 4G D5": { source:"GTX 960 2G D5", scale:1.15 },

    "P104-100": { source:"CMP 30HX", scale:1.08 },
    "CMP 40HX": { source:"CMP 30HX", scale:1.10 }
}
Object.keys(phucFPSGpuFallback).forEach(gpuKey => {
    const config = phucFPSGpuFallback[gpuKey];
    const sourceData = fpsDatabase[config.source];
    if (!sourceData) return;
    if (!fpsDatabase[gpuKey]) fpsDatabase[gpuKey] = {};
    Object.keys(sourceData).forEach(gameID => {
        if (Array.isArray(fpsDatabase[gpuKey][gameID])) return;
        const values = sourceData[gameID];
        if (!Array.isArray(values)) return;
        fpsDatabase[gpuKey][gameID] = values.map(value => Math.max(5, Math.round(value * config.scale)));
    });
});

/* Intel HD 630 — original integrated graphics reference values */
fpsDatabase["Intel HD 630"] = {
    valorant:[45,35,28], lol:[70,55,42], minecraft:[55,42,32], minecraftShader:[15,11,8],
    deltaforce:[10,8,6], cs2:[25,19,14], genshin:[18,14,10], honkai:[16,12,9], wukong:[5,5,5],
    freefire:[40,32,25], wuthering:[7,5,5], callofduty:[9,7,5], roblox:[55,45,35],
    fortnite:[25,19,14], gta5:[22,17,13], apex:[20,15,11], dota2:[42,33,25],
    eldenring:[7,5,5], rocketleague:[45,35,27]
};

const phucGpuFallback = {

    /* =========================
       GTX 700
    ========================= */

    "GTX 750 2G D5": {
        base: "GT 730 2GB",
        scale: 1.18
    },

    "GTX 750 Ti 2G D5": {
        base: "GTX 660 2G D5",
        scale: 0.92
    },

    "GTX 760 2G D5": {
        base: "GTX 950 2G D5",
        scale: 0.92
    },

    "GTX 770 2G D5": {
        base: "GTX 950 2G D5",
        scale: 1.08
    },

    "GTX 780 3G D5": {
        base: "GTX 960 2G D5",
        scale: 1.02
    },


    /* =========================
       GTX 600
    ========================= */

    "GTX 650 1G D5": {
        base: "GT 730 2GB",
        scale: 0.90
    },

    "GTX 560 1G D5": {
        base: "GTS 450",
        scale: 1.12
    },


    /* =========================
       GTX 900
    ========================= */

    "GTX 970 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.25
    },

    "GTX 980 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.40
    },

    "GTX 980 Ti 6G D5": {
        base: "GTX 960 2G D5",
        scale: 1.58
    },


    /* =========================
       GTX 1000
    ========================= */

    "GTX 1050 2G D5": {
        base: "GTX 960 2G D5",
        scale: 0.98
    },

    "GTX 1050 Ti 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.08
    },

    "GTX 1060 3G D5": {
        base: "GTX 960 2G D5",
        scale: 1.32
    },

    "GTX 1060 6G D5": {
        base: "GTX 960 2G D5",
        scale: 1.42
    },


    /* =========================
       GTX 16
    ========================= */

    "GTX 1630 4G D6": {
        base: "GTX 960 2G D5",
        scale: 0.98
    },

    "GTX 1650 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.12
    },


    /* =========================
       GPU MINING
    ========================= */

    "CMP 40HX": {
        base: "CMP 30HX",
        scale: 1.12
    },

    "P104-100": {
        base: "GTX 960 2G D5",
        scale: 1.22
    }

}
Object.keys(phucGpuFallback).forEach(gpu => {
    const config = phucGpuFallback[gpu];
    const source = fpsDatabase[config.base];
    if (!source) return;
    if (!fpsDatabase[gpu]) fpsDatabase[gpu] = {};
    Object.keys(source).forEach(gameID => {
        const values = source[gameID];
        if (!Array.isArray(values)) return;
        if (Array.isArray(fpsDatabase[gpu][gameID])) return;
        fpsDatabase[gpu][gameID] = values.map(value => Math.max(5, Math.round(value * config.scale)));
    });
});

/* The original source appends the six extended game records to the base game list. */
phucExtraGames.forEach(game => { if (!fpsGames.some(item => item.id === game.id)) fpsGames.push(game); });

function getComponentPrice(name) { return Number(componentPrices[name] || 0); }
function getBuildTotal(build) { return (build.parts || []).reduce((sum, part) => sum + getComponentPrice(part[1]), 0); }
function getDisplayPartName(name) {
    return String(name || '').trim().replace(/\s+SHOP\b.*$/i, '').replace(/\s{2,}/g, ' ').trim();
}
function getShopeeLink(part) {
    const name = Array.isArray(part) ? part[1] : (part && part.fullName);
    const link = shopeeLinks[name];
    return link && /^https?:\/\//i.test(link) && link !== 'https://shopee.vn/' && !/LINK_SHOPEE/i.test(link) ? link : '';
}
function getBuildPart(build, type) {
    const part = (build.parts || []).find(item => String(item[0] || item.type || '').toLowerCase() === String(type).toLowerCase());
    return part ? (Array.isArray(part) ? part[1] : part.fullName) : 'Không có';
}

function getAutoBuildBudget(build){

    // Lấy giá THẬT từ các linh kiện trong build
    const price = getBuildTotal(build);

    if(!price) return 1;

    /*
        QUY TẮC:

        1.000.000 -> PC 1 triệu
        1.999.999 -> PC 1 triệu

        2.000.000 -> PC 2 triệu
        2.999.999 -> PC 2 triệu

        3.000.000 -> PC 3 triệu
        3.999.999 -> PC 3 triệu

        4.000.000 -> PC 4 triệu
        4.999.999 -> PC 4 triệu

        ...
    */

    return Math.max(1, Math.floor(price / 1000000));
}
function autoGroupBuilds(source){
    const grouped = {};

    Object.keys(source || {}).forEach(sourceKey => {

        const list = Array.isArray(source[sourceKey])
            ? source[sourceKey]
            : [];

        list.forEach((build, sourceIndex) => {

            if(!build || typeof build !== "object"){
                return;
            }

            const budget = getAutoBuildBudget(build);

            if(!grouped[budget]){
                grouped[budget] = [];
            }

            grouped[budget].push({
                ...build,
                _autoBudget: budget,
                _sourceGroup: sourceKey,
                _sourceIndex: sourceIndex
            });

        });
    });

    // Sắp xếp cấu hình trong từng mức giá
    // từ rẻ -> đắt
    Object.keys(grouped).forEach(budget => {

        grouped[budget].sort((a, b) => {

            const pa = getBuildTotal(a);
            const pb = getBuildTotal(b);

            if(pa !== pb){
                return pa - pb;
            }

            // Nếu cùng giá thì giữ thứ tự ban đầu
            return Number(a._sourceIndex || 0)
                 - Number(b._sourceIndex || 0);
        });

    });

    return grouped;
}
const builds = autoGroupBuilds(buildsSource);

function getBuildGPU(build){

    if(!build){
        return null;
    }

    const gpu =
        String(
            getBuildPart(build,"VGA") || ""
        ).toUpperCase();

    const cpu =
        String(
            getBuildPart(build,"CPU") || ""
        ).toUpperCase();


    /* =========================================
       NVIDIA GT 400 / 500
    ========================================= */

    if(gpu.includes("GTS 450")){
        return "GTS 450";
    }

    if(gpu.includes("GTX 560")){
        return "GTX 560 1G D5";
    }

    if(gpu.includes("GTX 560 TI")){
        return "GTX 560 1G D5";
    }


    /* =========================================
       NVIDIA GTX 600
    ========================================= */

    if(gpu.includes("GTX 650")){
        return "GTX 650 1G D5";
    }

    if(gpu.includes("GTX 660")){
        return "GTX 660 2G D5";
    }


    /* =========================================
       NVIDIA GTX 700
    ========================================= */

    if(gpu.includes("GTX 750 TI")){
        return "GTX 750 Ti 2G D5";
    }

    if(gpu.includes("GTX 750")){
        return "GTX 750 2G D5";
    }

    if(gpu.includes("GTX 760")){
        return "GTX 760 2G D5";
    }

    if(gpu.includes("GTX 770")){
        return "GTX 770 2G D5";
    }

    if(gpu.includes("GTX 780")){
        return "GTX 780 3G D5";
    }


    /* =========================================
       NVIDIA GTX 900
    ========================================= */

    if(gpu.includes("GTX 950")){
        return "GTX 950 2G D5";
    }

    if(gpu.includes("GTX 960")){
        return "GTX 960 2G D5";
    }

    if(gpu.includes("GTX 970")){
        return "GTX 970 4G D5";
    }

    if(gpu.includes("GTX 980 TI")){
        return "GTX 980 Ti 6G D5";
    }

    if(gpu.includes("GTX 980")){
        return "GTX 980 4G D5";
    }


    /* =========================================
       NVIDIA GTX 1000
    ========================================= */

    if(gpu.includes("GTX 1050 TI")){
        return "GTX 1050 Ti 4G D5";
    }

    if(gpu.includes("GTX 1050")){
        return "GTX 1050 2G D5";
    }

    if(gpu.includes("GTX 1060")){

        if(
            gpu.includes("6G") ||
            gpu.includes("6GB")
        ){
            return "GTX 1060 6G D5";
        }

        return "GTX 1060 3G D5";
    }


    /* =========================================
       NVIDIA GTX 16
    ========================================= */

    if(gpu.includes("GTX 1650")){
        return "GTX 1650 4G D5";
    }

    if(gpu.includes("GTX 1630")){
        return "GTX 1630 4G D6";
    }


    /* =========================================
       NVIDIA GT
    ========================================= */

    if(gpu.includes("GT 730")){
        return "GT 730 2GB";
    }


    /* =========================================
       GPU ĐẶC BIỆT
    ========================================= */

    if(gpu.includes("CMP 30HX")){
        return "CMP 30HX";
    }

    if(gpu.includes("CMP 40HX")){
        return "CMP 40HX";
    }

    if(gpu.includes("P104-100")){
        return "P104-100";
    }


    /* =========================================
       APU
    ========================================= */

    if(
        cpu.includes("2200G") ||
        cpu.includes("3200G") ||
        cpu.includes("2400G") ||
        cpu.includes("3400G") ||
        gpu.includes("VEGA 8")
    ){
        return "Vega 8";
    }


    /* =========================================
       INTEL INTEGRATED — FALLBACK
    ========================================= */

    if(
        cpu.includes("I5 2500") ||
        cpu.includes("I3 8100") ||
        cpu.includes("I3 9100") ||
        cpu.includes("I5 8400") ||
        cpu.includes("I5 8500") ||
        cpu.includes("I5 9400")
    ){

        return "Intel HD 630";
    }


    return null;
}
function getNearestFPSGPU(gpu){

    const name = String(gpu || "").toUpperCase();

    if(name.includes("GTX 560")) return "GTS 450";
    if(name.includes("GTX 650")) return "GTS 450";
    if(name.includes("GTX 660")) return "GTX 950 2G D5";
    if(name.includes("GTX 750 TI")) return "GTX 660 2G D5";
    if(name.includes("GTX 750")) return "GT 730 2GB";
    if(name.includes("GTX 760")) return "GTX 950 2G D5";
    if(name.includes("GTX 770")) return "GTX 950 2G D5";
    if(name.includes("GTX 780")) return "GTX 960 2G D5";
    if(name.includes("GTX 970")) return "GTX 960 2G D5";
    if(name.includes("GTX 980")) return "GTX 960 2G D5";
    if(name.includes("GTX 1050")) return "GTX 960 2G D5";
    if(name.includes("GTX 1060")) return "GTX 960 2G D5";
    if(name.includes("GTX 1650")) return "GTX 960 2G D5";
    if(name.includes("P104")) return "CMP 30HX";
    if(name.includes("CMP")) return "CMP 30HX";
    if(name.includes("VEGA")) return "Vega 8";
    if(name.includes("INTEL HD")) return "Intel HD 630";

    return null;
}
function getCPUFactor(cpu) {
    const name = String(cpu || "").toUpperCase();

    /*
      Hệ số bảo thủ cho CPU cũ/yếu hơn mức tham chiếu.
      CPU không được cộng FPS tùy tiện chỉ vì tên đời mới hơn.
      Đây vẫn là hệ số ước tính, không thay thế benchmark theo đúng CPU.
    */
    if (name.includes("I5 2500")) return 0.90;
    if (name.includes("E5 2676")) return 0.92;
    if (name.includes("E5 2680")) return 0.94;
    if (name.includes("I5 4690")) return 0.96;
    if (name.includes("I5 6600")) return 0.97; // H110M2/FPT + i5-6600: hệ số thận trọng, không phải FPS benchmark riêng
    if (name.includes("I5 6500")) return 0.97;
    if (name.includes("I3 8100")) return 0.95;
    if (name.includes("I3 9100")) return 0.97;
    if (name.includes("I3 10100")) return 1.00;
    if (name.includes("I5 9500")) return 1.00;
    if (name.includes("E3 1230")) return 0.96;
    if (name.includes("RYZEN 3 2200G")) return 0.94;
    if (name.includes("RYZEN 5 2600")) return 0.98;

    // CPU chưa nhận diện: không tự cộng hiệu năng.
    return 0.96;
}
function getRAMFactor(ram) {
    const name = String(ram || "").toUpperCase();

    // RAM chủ yếu ảnh hưởng giật/khựng và 1% low; hệ số này chỉ là ước tính thận trọng.
    if (name.includes("2X4GB")) return 0.92;
    if (name.includes("8GB")) return 0.97;
    if (name.includes("16GB") || name.includes("2X8GB")) return 1.00;
    return 0.94;
}
function getStorageFactor(build) {
    // SSD/HDD ảnh hưởng chủ yếu thời gian tải; không tự nhân/chia FPS trung bình.
    return 1.00;
}
function getBuildFPS(build, gameID){

    if(!build){
        return null;
    }

    const gpu =
        getBuildGPU(build);

    if(!gpu){
        return null;
    }

    let database =
        fpsDatabase[gpu];


    /* =========================================
       GPU CHƯA CÓ DATABASE
       → tìm GPU gần nhất
    ========================================= */

    if(!database){

        const fallbackGPU =
            getNearestFPSGPU(gpu);

        if(fallbackGPU){
            database =
                fpsDatabase[fallbackGPU];
        }

    }


    if(!database){
        return null;
    }


    const baseFPS =
        database[gameID];

    if(!Array.isArray(baseFPS)){
        return null;
    }


    const cpu =
        getBuildPart(build,"CPU");

    const ram =
        getBuildPart(build,"RAM");


    const cpuFactor =
        getCPUFactor(cpu);

    const ramFactor =
        getRAMFactor(ram);


    const storageFactor =
    getStorageFactor(build);


/* =========================================
   HỆ SỐ TỔNG

   GPU = database gốc
   CPU = ảnh hưởng CPU-bound
   RAM = ảnh hưởng nhẹ
   SSD/HDD = ảnh hưởng rất nhẹ
========================================= */

const factor =
    cpuFactor *
    ramFactor *
    storageFactor;


    const average =
        baseFPS.map(fps=>{

            return Math.max(
                5,
                Math.round(
                    fps * factor
                )
            );

        });


    // Mô hình 1% Low tham khảo theo nhóm tải game; không phải số đo benchmark.
    // Game eSports thường có độ dao động thấp hơn; game thế giới mở/AAA dao động lớn hơn.
    const lowFactorByGame = {
        valorant:.78, lol:.80, minecraft:.72, minecraftShader:.68,
        deltaforce:.66, cs2:.70, genshin:.74, honkai:.76,
        wukong:.62, freefire:.76, wuthering:.64, callofduty:.62,
        roblox:.72, fortnite:.68, gta5:.68, apex:.66,
        dota2:.72, eldenring:.68, rocketleague:.78
    };
    const lowFactor = lowFactorByGame[gameID] || .70;
    const low1Percent = average.map(fps => Math.max(5, Math.round(fps * lowFactor)));


    return {

        average,

        low1Percent

    };

}

function classifyBuild(build) {
    const name = String(build.name || '').toLowerCase();
    const mainboard = String(getBuildPart(build, 'Mainboard') || '').toLowerCase();
    const cpu = String(getBuildPart(build, 'CPU') || '').toLowerCase();
    const gpu = String(getBuildPart(build, 'VGA') || '').toLowerCase();
    const allParts = (build.parts || []).map(part => String(part[1] || '').toLowerCase()).join(' ');

    // X99 has the highest priority: an X99 system must never fall into another category.
    if (/x99/.test(mainboard) || /x99/.test(name) || /x99/.test(allParts)) return 'x99';

    // Respect an explicit category on future source records when X99 did not take priority.
    const explicitCategory = String(build.category || '').trim().toLowerCase();
    if (['chinh-dao', 'ta-dao', 'x99'].includes(explicitCategory)) return explicitCategory;

    // Tà Đạo indicators: specialized mining GPUs and known modification-oriented CPU examples.
    const specializedGpu = /(?:cmp\s*)?(?:30|40)\s*hx|p104(?:\s*[-]?\s*100)?|p106(?:\s*[-]?\s*100)?/.test(gpu);
    const modifiedCpu = /e5\s*[-]?\s*1230\s*v5|e3\s*[-]?\s*1220\s*v5/.test(cpu);
    if (/tà\s*đạo|ta\s*dao|cpu\s*mod/.test(name) || specializedGpu || modifiedCpu) return 'ta-dao';

    return 'chinh-dao';
}

function makeBuildRecord(build, sourceGroup, sourceIndex) {
    const parts = (build.parts || []).map((part, index) => {
        const fullName = String(part[1] || '').trim();
        return {
            id: `part-${sourceGroup}-${sourceIndex}-${index}`,
            type: String(part[0] || 'Linh kiện'),
            fullName,
            displayName: getDisplayPartName(fullName),
            price: getComponentPrice(fullName),
            shopeeUrl: getShopeeLink(part)
        };
    });
    return {
        id: `pc-${sourceGroup}-${sourceIndex + 1}`,
        category: classifyBuild(build),
        name: String(build.name || 'Cấu hình PC'),
        sourcePriceLabel: String(build.price || ''),
        badge: String(build.badge || ''),
        sourceGroup: String(sourceGroup),
        sourceIndex,
        totalPrice: parts.reduce((sum, part) => sum + Number(part.price || 0), 0),
        parts
    };
}

const PC_BUILDS = Object.entries(buildsSource).flatMap(([group, list]) =>
    (Array.isArray(list) ? list : []).map((build, index) => makeBuildRecord(build, group, index))
);

// ADD NEW PC CONFIGURATIONS HERE
// Add future configurations directly to PC_BUILDS using this shape:
// PC_BUILDS.push({
//   id: 'pc-new-001', category: 'chinh-dao', name: 'Tên cấu hình', totalPrice: 0,
//   parts: [{ type: 'CPU', fullName: 'TÊN GỐC ĐẦY ĐỦ', displayName: 'Tên hiển thị', price: 0, shopeeUrl: '' }]
// });

// GAME AND FPS DATABASE — original image paths and the original [LOW, MEDIUM, HIGH] order.
const FPS_GAMES = fpsGames.map(game => ({ ...game }));

window.PHUC_PC_DATA = {
    componentPrices, shopeeLinks, buildsSource, builds, PC_BUILDS,
    fpsDatabase, fpsGames: FPS_GAMES,
    phucExtraGames, phucExtraFPS, phucGpuFallback, phucFPSGpuFallback,
    getComponentPrice, getDisplayPartName, getShopeeLink, getBuildTotal,
    getBuildPart, getBuildGPU, getBuildFPS, classifyBuild
};
})();
/* PHUC PC — ORIGINAL DATA MIGRATION
   PC component names, component prices, Shopee URLs, build lists, FPS database,
   GPU recognition and FPS fallback rules are migrated from the supplied index.html.
   Customer-facing names are shortened only at render time; the original fullName
   is always used to match componentPrices and shopeeLinks.
*/
(() => {
const componentPrices = {
    
"H61 LỖI 1 USB SHOP XUANBAOPC":200000,
"H61 SHOP LKMT SG":184000,
"H61 ITX 17X17 SHOP PIN LINH KIEN MAY TINH":270000,
"H81 LỖI 1-2 USB KV.PC":230000,
"H81 SOCKET XẤU + 1 RAM SHOP BÃO PC":200000,
"H81 SHOP NGOCROI":277000,
"ASROCK H81-DGS SHOP HOANGHIEPCOMPUTER":214000,
"H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X":336000,
"PRIME H110M2/FPT SHOP NGOCROI1611_SHOP":422000,
"H110 SHOP BK COMPUTER":412000,
"H110 RAM LAPTOP DDR3":356000,
"H310 RAM LAPTOP DDR3":488000,
"H310 LỖI 2-3 USB CÓ NVME SHOP BÃO PC":549000,
"ASROCK H310CM-HDV SHOP PHUKIENVIETNAM":422000,
"H310 SHOP NGOCROI":487000,
"H370 + I5 9600 SHOP PHUONG_279":2100000,
"H410 SHOP NGOCROI":455000,
"H510 SHOP DANGQUYEN COMPUTER":570000,
"GIGABYTE H510M H + I3 10105F SHOP I_N56ULCJJ":1750000,
"GIGABYTE H610M D2H DDR4 SHOP LINH KIEN PC 2HANDLAND":850000,
"A320 SHOP LINHKIENVIETNAM":650000,
"A320 ĐÃ QUA SỬA CHỮA SHOP NEKO PC":429000,
"X99 DDR3 SHOP XEON THANH HÓA":667000,
"X99 DDR4 SHOP VI TÍNH GIA PHÁT 232":603000,



"I5 2500 SHOP SAM PC":159000,
"I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36":382000,
"E3 1220 V5 SHOP GUYOUNG COMPUTER":257000,
"E3 1230 V5 SHOP GUYOUNG COMPUTER":274000,
"I5 6500 SHOP HAITRIEUCOMPUTER":390000,
"I5 6600 SHOP MT-HAITRIEU":520000,
"I5 6600 SHOP MÁY TÍNH LHP":382000,
"I3 8100 SHOP ANH THƯ PC":456000,
"I3 8300 SHOP ANH THƯ PC":496000,
"I3 9100 SHOP ANH THƯ PC":639000,
"I3 9100F SHOP ANH THƯ PC":496000,
"I3 9100F SHOP BẢO AN TECH SHOP":435000,
"I5 9500 SHOP ANH THƯ PC":1558000,
"I3 10100 SHOP GLB STORE":1864000,
"I3 10105 SHOP BÃO PC":1955000,
"I3 10100F SHOP BÃO PC":1360000,
"I3 10105F SHOP BÃO PC":1400000,
"I5 10400 SHOP HAITRIEUCOMPUTER":2280000,
"I3 12100F SHOP GEARS01":1856000,


"Ryzen 3 2200G SHOP PC88DX":520000,
"Ryzen 5 2600 SHOP XEON THANH HÓA":800000,
"E5 2673 V3 SHOP THƯƠNG KHUNG":295000,
"E5 2676 V3 SHOP THƯƠNG KHUNG":328000,
"E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT":209000,


"TẢN STOCK INTEL SHOP TINHOCANHSANGVIET":30000,
"TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC":70000,
"TẢN COOLER MASTER HYPER 212 LE SHOP KHOHANGCONGNGHE.":170000,
"TẢN MÁY BỘ SHOP LINH_KIEN_PC_LAPTOP_CU!!":46000,
"TẢN A200 PLUS SHOP ĐỨC ANH COMPUTER SÀI GÒN":91000,
"TẢN ID-COOLING SE-903-XT BLACK SHOP HOÀNG HÀ PC":160000,
"TẢN A220 SHOP VI TÍNH GIA PHÁT 232":98000,
"TẢN K400 SHOP ĐỨC ANH COMPUTER":200000,
"TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND":184000,
"TẢN CR1000 SHOP ĐỨC ANH COMPUTER":278000,
"TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE":75000,
"TẢN K400 SHOP MPCG SHOP":200000,
"TẢN CR1000 SHOP MPCG SHOP":278000,
"TẢN CR1000 CŨ SHOP LINH PHỤ KIỆN HÀ NỘI":205000,




"4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH":110000,
"2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH":210000,
"8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2":320000,
"8GB DDR3 KHÔNG TẢN BUS 1600 SHOP LINH_KIEN_PC_LAPTOP_CU!!":319000,
"2X8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2":620000,


"4GB DDR3 CÓ TẢN SHOP LKMT SG":127000,
"2X4GB DDR3 CÓ TẢN SHOP LKMT SG":230000,
"8GB DDR3 CÓ TẢN SHOP GIÓ PC2":310000,
"2X8GB DDR3 CÓ TẢN SHOP GIÓ PC2":630000,



"4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ":400000,
"2X4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ":750000,
"8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM":750000,
"8GB DDR4 GSKILL BUSS 2666 SHOP PC_LAPTOPS":800000,
"2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM":1400000,
"8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC":720000,
"2X8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC":1400000,
"16GB DDR4 KHÔNG TẢN SHOP TINIPC":1800000,


"4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM":400000,
"2X4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM":760000,
"8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN":760000,
"KINGMAX 8GB DDR4 ZEUS BUS 2400 SHOP NGUYENHAINAM15102016":800000,
"2X8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN":1560000,
"2X8GB DDR4/2666 KLLISRE SHOP XSTAR STORE HN":1758000,
"8GB DDR4 CÓ TẢN SHOP ANH THƯ PC":750000,
"2X8GB DDR4 CÓ TẢN SHOP ANH THƯ PC":1670000,
"16GB DDR4 CÓ TẢN SHOP NGUYENANHPC":1900000,


"4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":400000,
"2X4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":760000,
"8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":780000,
"2X8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM":1670000,
"16GB DDR4 AMD KHÔNG TẢN SHOP TINIPC":1800000,


"4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":430000,
"2X4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":760000,
"8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":790000,
"2X8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM":1700000,
"16GB DDR4 AMD CÓ TẢN SHOP NGUYENANHPC":1800000,


"4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":98000,
"2X4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":180000,
"8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":250000,
"2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":500000,
"16GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01":550000,



"4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":400000,
"2X4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":760000,
"8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":1100000,
"2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":1700000,
"16GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01":1800000,




"GTS 450 1G D5 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36":390000,
"GTX 560 1G D5 SHOP TEACHCARE":450000,
"GTX 650 1G D5 SHOP CUCVANGGIAHUNG":500000,
"GTX 660 2G D5 SHOP RACHGIATECH":717000,
"GTX 760 2G D5 SHOP TAI2443":1000000,
"GTX 770 2G D5 SHOP MAYTINHCB":948000,
"GTX 950 2G D5 1FAN SHOP TOANVOHONG":1100000,
"GTX 950 2G D5 1FAN SHOP RACHGIATECH":970000,
"GTX 960 2G D5 SHOP QUYETTIEN COMPUTER":1150000,
"GTX 960 2G D5 SHOP TOANVOHONG":1250000,
"GTX 970 4G D5 SHOP LKMT SG":1470000,
"GTX 1060 3G D5 SHOP STAR-PC":1700000,
"GALAX GTX 1060 3G D5 SHOP HOANGHIEPCOMPUTER":1650000,
"GTX 1060 6G D5 SHOP LKLAPTOPPCCU":2300000,
"CMP 30HX":680000,
"CMP 40HX":1000000,
"P104-100":500000,


"SSD SATA 60GB SHOP LINHKIENCU68":240000,
"SSD SATA 120GB SK80% SHOP MÁY TÍNH QUÂN QUANG":290000,
"SSD SATA 120GB SK80% SHOP ĐỒ CÔNG NGHỆ THÔNG MINH":294000,
"SSD SATA 128GB SK89% SHOP KV.PC":285000,
"SSD SATA 128GB SK90% SHOP SHOPCUACHIN":290000,
"SSD SATA 120/128GB SK100% SHOP NAMPHONG LAB":290000,
"SSD SATA 128GB NGẪU NHIÊN SHOP ANH THƯ COMPUTER":290000,
"SSD SATA 120GB SK80% SHOP VŨ SỈ LINH KIỆN PC 50N 74Y":300000,
"SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN":318000,
"SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE":265000,
"SSD SATA 120GB SK95% SHOP LINH KIỆT ĐIỆN TỬ SHOP_36":285000,
"SSD SATA 128GB TRM SK99% SHOP SHOPCUACHIN":290000,
"SSD SATA 240GB EEKOO SHOP PHỤ KIỆN 5T":600000,
"SSD SATA 256GB LEXAR NS100 SHOP LADOO STORE":487000,


"HDD LAPTOP 250GB SK100% SHOP BACHKHOA":80000,
"HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC":80000,
"HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI":200000,


"NGUỒN CORSAIR VS450 SHOP TRỌNG TÍN PC":400000,
"NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN":276000,
"NGUỒN XIGMATEK X-POWER III 450 SHOP TIN HỌC ĐÔNG ANH":405000,
"NGUỒN ANTEC ATOM ZEN 450W SHOP TẤN PHÁT AD":438000,
"NGUỒN ECO INFINITY 450W SHOP LINH KIỆN 2ND STORE":328000,
"NGUỒN MIK S-POWER 500W":290000,
"NGUỒN CYCLONE II SERIES SHOP MÁY TÍNH MINH HUY":300000,
"NGUỒN HUNTKEY 500W SHOP BẢO QUỐC LÊ COMPUTER":329000,
"NGUỒN SILVER STONE 500W ST50F-ESB SHOP SẾU SHOP":357000,
"NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC":350000,
"NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM":323000,
"NGUỒN FPS HEXA 500W SHOP LINH KIỆN 2ND STORE":320000,
"NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE.":323000,
"NGUỒN FPS SAGA 500W SHOP TIN HỌC THÀNH MINH":320000,
"NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH":352000,
"NGUỒN MSI MAG A500N-H 500W SHOP MPCG SHOP":513000,
"NGUỒN AC550 FR 550W SHOP NGUYỄN VŨ STORE":580000,
"NGUỒN GAMDIAS AURA GP550 550W SHOP NGUYỄN VŨ STORE":490000,
"NGUỒN KENOO 650W":380000,
"NGUỒN AC550 FR 550W SHOP NGỌC TUYỀN COMPUTER (NTC)":569000,


"ĐẾ BẮT MAIN":20000,
"CASE VSP V2896 SHOP BLACKSHEEP COMPUTER":160000,
"CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG":150000,
"CASE ATX GIPCO SHOP SAOBACKINHDOANH":165000,
"CASE M-ATX GLOWY G803 KÍNH MỜ SHOP THANH_LÝ_MÁY_TÍNH":180000,
"CASE XIGMATEK XS-19-MATX SHOP PHÚC LÂM COMPUTER":150000,
"CASE XIGMATEK AQUA MS SHOP MPCG SHOP":321000,
"CASE HUNTKEY S900 BLACK SHOP BLACKSHEEP COMPUTER":321000,
"CASE XIGMATEK STAR 3F SHOP MINHPHUONGPC":376000,
"CASE XIGMATEK STAR 3F 4 FAN SHOP BLACKSHEEP COMPUTER":456000,
}

const shopeeLinks = {
    

    
    "H61 LỖI 1 USB SHOP XUANBAOPC": "https://s.shopee.vn/8AWOTkNREN",
    "H61 SHOP LKMT SG": "https://s.shopee.vn/5q8ThTWByG",
    "H81 LỖI 1-2 USB KV.PC": "https://s.shopee.vn/5LCD6ZhFMZ",
    "H81 SOCKET XẤU + 1 RAM SHOP BÃO PC": "https://s.shopee.vn/50ZMhyqUzW",
    "H81 SHOP NGOCROI": "https://s.shopee.vn/30oIKJjCgV",
    "ASROCK H81-DGS SHOP HOANGHIEPCOMPUTER":"https://s.shopee.vn/1gJNRFKcHR",
    "H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X": "https://s.shopee.vn/5VVdIyIKMj",
    "PRIME H110M2/FPT SHOP NGOCROI1611_SHOP":"https://s.shopee.vn/9V2GIf5TtP",
    "H110 SHOP BK COMPUTER": "https://s.shopee.vn/1Lg4LKNxHJ",
    "H110 RAM LAPTOP DDR3": "https://s.shopee.vn/6VOAUtYDyg",
    "H310 RAM LAPTOP DDR3": "https://s.shopee.vn/9pecT5kFTO",
    "ASROCK H310CM-HDV SHOP PHUKIENVIETNAM":"https://s.shopee.vn/80DSVm8r3O",
    "H310 LỖI 2-3 USB CÓ NVME SHOP BÃO PC": "https://s.shopee.vn/1BMe9BGHub",
    "H310 SHOP NGOCROI": "https://s.shopee.vn/60Rtu4soEI",
    "H370 + I5 9600 SHOP PHUONG_279": "https://s.shopee.vn/5fp3VTpY7p",
    "H410 SHOP NGOCROI": "https://s.shopee.vn/4fwWJgApof",
    "H510 SHOP DANGQUYEN COMPUTER": "https://s.shopee.vn/qjnkeGIGQ",
    "GIGABYTE H610M D2H DDR4 SHOP LINH KIEN PC 2HANDLAND": "https://s.shopee.vn/2LZWKan90b",


    
    "A320 SHOP LINHKIENVIETNAM": "https://s.shopee.vn/2LYbYF2mE7",
    "A320 ĐÃ QUA SỬA CHỮA SHOP NEKO PC": "https://s.shopee.vn/9V1m5QxE4f",


    
    "X99 DDR3 SHOP XEON THANH HÓA": "https://s.shopee.vn/2LYbYHNy37",
    "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232": "https://s.shopee.vn/9AOvgqwnFl",
    "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232": "https://s.shopee.vn/AUuJHJRXAX",

    

    
// ========================================
// H61 — LGA1155 — INTEL GEN 2/3
// ========================================

    
    "I5 2500 SHOP SAM PC": "https://s.shopee.vn/6VOAW4UJGA",
    

    // Xeon dùng trên một số main H61 tùy BIOS
    

    // ========================================
    // H81 — LGA1150 — INTEL GEN 4
    // ========================================

   
    "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36": "https://s.shopee.vn/4fwWKk5D6h",
    

    // ========================================
    // H110 — LGA1151 — INTEL GEN 6/7
    // ========================================
    "E3 1220 V5 SHOP GUYOUNG COMPUTER": "https://s.shopee.vn/1gIulnh3L9",

    // Gen 6 — Skylake
    
    "I5 6500 SHOP HAITRIEUCOMPUTER": "https://s.shopee.vn/2gBRx971WD",
    "I5 6600 SHOP MT-HAITRIEU": "https://s.shopee.vn/W6xNAg0vG",
    "I5 6600 SHOP MÁY TÍNH LHP":"https://s.shopee.vn/5LChL0yfL9",
   

    // Pentium
    
    // Celeron
    

    // ========================================
    // H310 — LGA1151 — INTEL GEN 8/9
    // ========================================

    // Gen 8
    "I3 8100 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    "I3 8300 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
   

    // Gen 9
    "I3 9100 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    "I3 9100F SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    "I3 9100F SHOP BẢO AN TECH SHOP":"https://s.shopee.vn/3g4TLp74dX",
    "I3 9300": "LINK_SHOPEE",
    "I3 9350K": "LINK_SHOPEE",

    
    "I5 9500 SHOP ANH THƯ PC": "https://s.shopee.vn/8fSf6Cja2Z",
    

    // Pentium
    

    // Celeron
    

    // ========================================
    // H510 — LGA1200 — INTEL GEN 10/11
    // ========================================

    // Gen 10
    "I3 10100 SHOP GLB STORE": "https://s.shopee.vn/5LCD8A7AsV",
    "I3 10105 SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    "I3 10100F SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    "I3 10100 SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    

    "I5 10400 SHOP HAITRIEUCOMPUTER": "https://s.shopee.vn/6AlK7mNyt5",
    

    // Gen 11
    "I3 10105 SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",
    "I3 10105F SHOP BÃO PC": "https://s.shopee.vn/80CyJ6cyTw",

    // Gen 12
    "I3 12100F SHOP GEARS01": "https://s.shopee.vn/60SohLahrl",
   

    // Pentium
   

    // Celeron
    


        
        
        // ========================================
    // A320 — AM4 — AMD
    // ========================================

    // Ryzen 1000
   

    // Ryzen 2000
    "Ryzen 3 2200G SHOP PC88DX": "https://s.shopee.vn/1Lg4NI5TIc",
   
    "Ryzen 5 2600 SHOP XEON THANH HÓA": "https://s.shopee.vn/1Lg4NJDnZC",
    

    // Ryzen 3000
   

    // Ryzen 4000G
   
    // Ryzen 5000
    

    
    "E5 2673 V3 SHOP THƯƠNG KHUNG": "https://s.shopee.vn/8KpoiCRAVP",
    "E5 2676 V3 SHOP THƯƠNG KHUNG": "https://s.shopee.vn/8KpoiCRAVP",
    "E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT": "https://s.shopee.vn/7VGhigkmO3",

    
    "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET": "https://s.shopee.vn/3qNPM02c66",
    "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC": "https://s.shopee.vn/1VzUZjO5NO",
    "TẢN MÁY BỘ SHOP LINH_KIEN_PC_LAPTOP_CU!!":"https://s.shopee.vn/5AtFbhklE7",
    "TẢN A200 PLUS SHOP ĐỨC ANH COMPUTER SÀI GÒN": "https://s.shopee.vn/2qUsAC8V3K",
    "TẢN COOLER MASTER HYPER 212 LE SHOP KHOHANGCONGNGHE.":"https://s.shopee.vn/70KvJxtyog",
    "TẢN A220 SHOP VI TÍNH GIA PHÁT 232": "https://s.shopee.vn/6L4kKds5h6",
    "TẢN K400 SHOP ĐỨC ANH COMPUTER": "https://s.shopee.vn/1qcKyNqKEt",
    "TẢN ID-COOLING SE-903-XT BLACK SHOP HOÀNG HÀ PC":"https://s.shopee.vn/7pu2JcTIPQ",
    "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND": "https://s.shopee.vn/1Agn3mT6B",
    "TẢN CR1000 SHOP ĐỨC ANH COMPUTER": "https://s.shopee.vn/8AWOW2Acmf",
    "TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE": "https://s.shopee.vn/7KxHWYcQve",
    "TẢN K400 SHOP MPCG SHOP":"https://s.shopee.vn/9fLIes7L28",
    "TẢN CR1000 SHOP MPCG SHOP":"https://s.shopee.vn/1LgAjX4t5d",
    "TẢN CR1000 CŨ SHOP LINH PHỤ KIỆN HÀ NỘI":"https://s.shopee.vn/6fiVUa2U9s",
    

    
    
    
    
    "4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH": "https://s.shopee.vn/9zy2htvFPQ",
    "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH": "https://s.shopee.vn/9zy2htvFPQ",
    "8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2": "https://s.shopee.vn/50ZMklmGfd",
    "8GB DDR3 KHÔNG TẢN BUS 1600 SHOP LINH_KIEN_PC_LAPTOP_CU!!":"https://s.shopee.vn/9KioZN8UoW",
    "2X8GB DDR3 KHÔNG TẢN SHOP GIÓ PC2": "https://s.shopee.vn/50ZMklmGfd",

    
    "4GB DDR3 CÓ TẢN SHOP LKMT SG": "https://s.shopee.vn/2LYbZsvsVu",
    "2X4GB DDR3 CÓ TẢN SHOP LKMT SG": "https://s.shopee.vn/2LYbZsvsVu",
    "8GB DDR3 CÓ TẢN SHOP GIÓ PC2": "https://s.shopee.vn/8fSf7XpzgD",
    "2X8GB DDR3 CÓ TẢN SHOP GIÓ PC2": "https://s.shopee.vn/8fSf7XpzgD",
    
    
    
    "4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ": "https://s.shopee.vn/4fwWMFYoAX",
    "2X4GB DDR4 KHÔNG TẢN SHOP TUẤN PC NHẬT CŨ": "https://s.shopee.vn/4fwWMFYoAX",
    "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "8GB DDR4 GSKILL BUSS 2666 SHOP PC_LAPTOPS":"https://s.shopee.vn/1LgYZgLjsf",
    "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/3B7iZa2LYc",
    "2X8GB DDR4 KHÔNG TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/3B7iZa2LYc",
    "16GB DDR4 KHÔNG TẢN SHOP TINIPC": "https://s.shopee.vn/6VOAXjG41B",

    
    "4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "2X4GB DDR4 CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN": "https://s.shopee.vn/3qNPMz7G5o",
    "KINGMAX 8GB DDR4 ZEUS BUS 2400 SHOP NGUYENHAINAM15102016":"https://s.shopee.vn/7AeLWHXUdO",
    "2X8GB DDR4 CÓ TẢN SHOP VI TÍNH HAN": "https://s.shopee.vn/3qNPMz7G5o",
    "8GB DDR4 CÓ TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/LnXCYvUzw",
    "2X8GB DDR4 CÓ TẢN SHOP ANH THƯ PC": "https://s.shopee.vn/LnXCYvUzw",
    "2X8GB DDR4/2666 KLLISRE SHOP XSTAR STORE HN": "https://s.shopee.vn/7fb2gQTL5y",
    "16GB DDR4 CÓ TẢN SHOP NGUYENANHPC": "https://s.shopee.vn/7VGhjkTOps",

    
    
    "4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "2X4GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/2Vs1mOqPBJ",
    "8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "2X8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/AAHSv0V3Nq",
    "16GB DDR4 AMD KHÔNG TẢN SHOP TINIPC": "https://s.shopee.vn/70KR9CzxBy",

    
    "4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/7ptY8krq8B", 
    "2X4GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/7ptY8krq8B",  
    "8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/BU70gSjaQ", 
    "2X8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM": "https://s.shopee.vn/BU70gSjaQ", 
    "16GB DDR4 AMD CÓ TẢN SHOP NGUYENANHPC": "https://s.shopee.vn/3g3zB81wcu",

    
    
    "4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/4qFwZKiTwZ",
    "2X4GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/4qFwZKiTwZ",
    "8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/80CyLB1ZpR",
    "2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/80CyLB1ZpR",
    "16GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/80CyLB1ZpR",

    
    "4GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "2X4GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",  
    "8GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw", 
    "2X8GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",  
    "16GB DDR3 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",

     
     
    "4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/40gpaEBF8S",
    "2X4GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/40gpaEBF8S",
    "8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/1VzUbebbz5",
    "2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/1VzUbebbz5",
    "16GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01": "https://s.shopee.vn/1VzUbebbz5",

        
    "4GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "2X4GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "8GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "2X8GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",
    "16GB DDR4 ECC CÓ TẢN": "https://s.shopee.vn/4Vcrpyy3Pw",

    
    
    // ===== NVIDIA 400 SERIES =====
    
    "GTS 450 1G D5 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36": "https://s.shopee.vn/60Rtxxxc72",

   

    // ===== NVIDIA 500 SERIES =====
   

    
    "GTX 560 1G D5 SHOP TEACHCARE": "https://s.shopee.vn/5fp3ZN2Buv",
   

    // ===== NVIDIA 600 SERIES =====
   

    "GTX 650 1G D5 SHOP CUCVANGGIAHUNG": "https://s.shopee.vn/9AOvjobx2D",
   
    "GTX 650 Ti BOOST 2G D5": "LINK_SHOPEE",
    "GTX 660 2G D5 SHOP RACHGIATECH": "https://s.shopee.vn/2BFBOy6fEt",
    

        // ===== NVIDIA GT =====
    

    // ===== NVIDIA GTX 700 =====
    
    "GTX 760 2G D5 SHOP TAI2443": "https://s.shopee.vn/6AlKAKmDie",
    "GTX 770 2G D5 SHOP MAYTINHCB":"https://s.shopee.vn/BUbBQXL54",
    

    // ===== NVIDIA GTX 900 =====
    "GTX 950 2G D5 1FAN SHOP TOANVOHONG": "https://s.shopee.vn/W6xPwSlj8",
    "GTX 950 2G D5 1FAN SHOP RACHGIATECH": "https://s.shopee.vn/8fSf8xOtzr",
    "GTX 960 2G D5 SHOP QUYETTIEN COMPUTER": "https://s.shopee.vn/7ptY9SDnCT",
    "GTX 960 2G D5 SHOP TOANVOHONG":"https://s.shopee.vn/6q1V7niSEW",
    
    "GTX 970 4G D5 SHOP LKMT SG": "https://s.shopee.vn/7fa7xA0H3F",
   

    // ===== NVIDIA GTX 10 =====
   
    "GTX 1060 3G D5 SHOP STAR-PC": "https://s.shopee.vn/9fLCKr17nR",
    "GALAX GTX 1060 3G D5 SHOP HOANGHIEPCOMPUTER": "https://s.shopee.vn/7fb2gRC1Wy",
    "GTX 1060 6G D5 SHOP LKLAPTOPPCCU": "https://s.shopee.vn/8KpokPbY3e",
   

    "CMP 30HX": "https://s.shopee.vn/1gIuoF3Vwd",
    "CMP 40HX": "LINK_SHOPEE",
    "P104-100": "https://s.shopee.vn/4qFwa4dr6q",

    

    // ===== NVIDIA GTX 16 =====
   

    // ===== NVIDIA RTX 20 =====
    

    // ===== NVIDIA RTX 30 =====
    

    // ===== NVIDIA RTX 40 =====
   
    // ===== NVIDIA RTX 50 =====
   

    
    // ===== AMD RADEON HD 4000 =====
    

    // ===== AMD RADEON HD 5000 =====
   

    // ===== AMD RADEON HD 6000 =====
    

    // ===== AMD R7 =====
    

    // ===== AMD R9 =====
   

    // ===== AMD RX 400 =====
    

    // ===== AMD RX 500 =====
   

    // ===== AMD RX 5000 =====
    

    // ===== AMD RX 6000 =====
    

    // ===== AMD RX 7000 =====
    

    // ===== AMD RX 9000 =====
    

    
    "SSD SATA 60GB SHOP LINHKIENCU68": "https://s.shopee.vn/30oIOzqy9z",
    "SSD SATA 120GB SK80% SHOP MÁY TÍNH QUÂN QUANG": "https://s.shopee.vn/9fLCLIDB9N",
    "SSD SATA 120GB SK80% SHOP ĐỒ CÔNG NGHỆ THÔNG MINH":"https://s.shopee.vn/2gBwA9gep6",
    "SSD SATA 128GB SK89% SHOP KV.PC": "https://s.shopee.vn/6q10y6D2jc",
    "SSD SATA 120/128GB SK100% SHOP NAMPHONG LAB":"https://s.shopee.vn/7faaaKJBFB",
    "SSD SATA 128GB NGẪU NHIÊN SHOP ANH THƯ COMPUTER": "https://s.shopee.vn/1AgpYMMPA",
    "SSD SATA 128GB SK90% SHOP SHOPCUACHIN":"https://s.shopee.vn/7fac7Df9a8",
    "SSD SATA 120GB SK80% SHOP VŨ SỈ LINH KIỆN PC 50N 74Y": "https://s.shopee.vn/AUuJKrZjag",
    "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN": "https://s.shopee.vn/AKat8ZIMmP",
    "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE": "https://s.shopee.vn/40gpawIySh",
    "SSD SATA 120GB SK95% SHOP LINH KIỆT ĐIỆN TỬ SHOP_36": "https://s.shopee.vn/9AOvkRmayy",
    "SSD SATA 128GB TRM SK99% SHOP SHOPCUACHIN": "https://s.shopee.vn/9AOvkSYa15",
    "SSD SATA 240GB EEKOO SHOP PHỤ KIỆN 5T": "https://s.shopee.vn/9AOvkT83KV",
    "SSD SATA 256GB LEXAR NS100 SHOP LADOO STORE": "https://s.shopee.vn/7fb2gRg8Nw",

    
    "HDD LAPTOP 250GB SK100% SHOP BACHKHOA": "https://s.shopee.vn/W6xQeJraC",
    "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC": "https://s.shopee.vn/6L4kNNs632",

    
    "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI": "https://s.shopee.vn/4fwWOKhGOC",


    
    "NGUỒN CORSAIR VS450 SHOP TRỌNG TÍN PC": "https://s.shopee.vn/20vlDipMvL",
    "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN": "https://s.shopee.vn/8KpolNKnx5",
    "NGUỒN XIGMATEK X-POWER III 450 SHOP TIN HỌC ĐÔNG ANH": "https://s.shopee.vn/BU72NvTI8",
    "NGUỒN ANTEC ATOM ZEN 450W SHOP TẤN PHÁT AD": "https://s.shopee.vn/60Rtz7Q86o",
    "NGUỒN ECO INFINITY 450W SHOP LINH KIỆN 2ND STORE": "https://s.shopee.vn/5LCDBuNB3N",
    "NGUỒN MIK S-POWER 500W": "https://s.shopee.vn/9zy2kVeClE",
    "NGUỒN SILVER STONE 500W ST50F-ESB SHOP SẾU SHOP":"https://s.shopee.vn/50ZpPSNVQM",
    "NGUỒN CYCLONE II SERIES SHOP MÁY TÍNH MINH HUY": "https://s.shopee.vn/3VkZ0eWccm",
    "NGUỒN HUNTKEY 500W SHOP BẢO QUỐC LÊ COMPUTER": "https://s.shopee.vn/7AdrNOvi7K",
    "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC": "https://s.shopee.vn/70KRBIDuP1",
    "NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM": "https://s.shopee.vn/gQNdXlvZi",
    "NGUỒN FPS HEXA 500W SHOP LINH KIỆN 2ND STORE": "https://s.shopee.vn/7KxHZrrRu3",
    "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE.": "https://s.shopee.vn/3B7icHaHtd",
    "NGUỒN FPS SAGA 500W SHOP TIN HỌC THÀNH MINH": "https://s.shopee.vn/4LJg0R4Dfa",
    "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH": "https://s.shopee.vn/4LJg0R4Dfa",
    "NGUỒN MSI MAG A500N-H 500W SHOP MPCG SHOP": "https://s.shopee.vn/40gpbq4Ocp",
    "NGUỒN AC550 FR 550W SHOP NGUYỄN VŨ STORE":"https://s.shopee.vn/gQrmMrvLH",
    "NGUỒN GAMDIAS AURA GP550 550W SHOP NGUYỄN VŨ STORE":"https://s.shopee.vn/Lo1NsTLO7",
    "NGUỒN KENOO 650W": "https://s.shopee.vn/9V1m9xKAVY",
    "NGUỒN AC550 FR 550W SHOP NGỌC TUYỀN COMPUTER (NTC)": "https://s.shopee.vn/50aHVYfqSq",

    
    "ĐẾ BẮT MAIN": "https://s.shopee.vn/AUuJLzK6hl",
    "CASE VSP V2896 SHOP BLACKSHEEP COMPUTER": "https://s.shopee.vn/7VGhmUhm0r",
    "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG": "https://s.shopee.vn/20vlEPbi9w",
    "CASE M-ATX GLOWY G803 KÍNH MỜ SHOP THANH_LÝ_MÁY_TÍNH":"https://s.shopee.vn/6VOdCEM4AV",
    "CASE ATX GIPCO SHOP SAOBACKINHDOANH": "https://s.shopee.vn/9fLCMVtxXY",
    "CASE XIGMATEK XS-19-MATX SHOP PHÚC LÂM COMPUTER": "https://s.shopee.vn/1gIupou2Pg",
    "CASE XIGMATEK AQUA MS SHOP MPCG SHOP":"https://s.shopee.vn/9Kiq6Ixhec",
    "CASE HUNTKEY S900 BLACK SHOP BLACKSHEEP COMPUTER":"https://s.shopee.vn/4LKA9EoCwS",
    "CASE XIGMATEK STAR 3F 4 FAN SHOP BLACKSHEEP COMPUTER":"https://s.shopee.vn/1BbYNvJVE",
}

const buildsSource = {

    1: [
         {
            name: "Chính Đạo",
            price: "1.180.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "H81 SHOP NGOCROI"],
                ["CPU", "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "1.200.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                ["Mainboard", "H61 SHOP LKMT SG"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "GTS 450 1G D5 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Tà Đạo P104 - 100",
            price: "2.350.000đ",
            badge: "🎮 GAMING",
            parts: [
                ["Mainboard", "H61 SHOP LKMT SG"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "P104-100"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Tà Đạo 30HX",
            price: "1.600.000đ",
            badge: "🎮 GAMING",
            parts: [
                ["Mainboard", "H61 LỖI 1 USB SHOP XUANBAOPC"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "CMP 30HX"],
                ["HDD", "HDD LAPTOP 500GB SK80% SHOP BÁN GÌ CŨNG ĐƯỢC"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }

       

       
    ],


    2: [
        {
            name: "Game Ổn",
            price: "2.000.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "H61 LỖI 1 USB SHOP XUANBAOPC"],
                ["CPU", "I5 2500 SHOP SAM PC"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN MIK S-POWER 500W"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Tà Đạo 30HX",
            price: "2.350.000đ",
            badge: "🎮 GAMING",
            parts: [
                ["Mainboard", "H81 LỖI 1-2 USB KV.PC"],
                ["CPU", "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "2X4GB DDR3 KHÔNG TẢN SHOP LKMT - TQH"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN ECO INFINITY 450W SHOP LINH KIỆN 2ND STORE"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "2.350.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                ["Mainboard", "ASROCK H81-DGS SHOP HOANGHIEPCOMPUTER"],
                ["CPU", "I5 4690 SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["Tản", "TẢN MÁY BỘ SHOP LINH_KIEN_PC_LAPTOP_CU!!"],
                ["RAM", "8GB DDR3 KHÔNG TẢN BUS 1600 SHOP LINH_KIEN_PC_LAPTOP_CU!!"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 120/128GB SK100% SHOP NAMPHONG LAB"],
                ["Nguồn", "NGUỒN SILVER STONE 500W ST50F-ESB SHOP SẾU SHOP"],
                ["Case", "CASE M-ATX GLOWY G803 KÍNH MỜ SHOP THANH_LÝ_MÁY_TÍNH"]
            ]
        },

         
         {
            name: "AMD",
            price: "2.600.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "A320 SHOP LINHKIENVIETNAM"],
                ["CPU", "Ryzen 3 2200G SHOP PC88DX"],
                ["Tản", "TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE"],
                ["RAM", "8GB DDR4 AMD KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN MAGIC MG-450 450W SHOP CONGNGHE1.VN"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }
   
],


    3: [
        {
            name: "Tà Đạo 30HX",
            price: "3.100.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X"],
                ["CPU", "I5 6500 SHOP HAITRIEUCOMPUTER"],
                ["Tản", "TẢN STOCK INTEL SHOP TINHOCANHSANGVIET"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "3.150.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "H110 SHOP BK COMPUTER"],
                ["CPU", "I5 6500 SHOP HAITRIEUCOMPUTER"],
                ["Tản", "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "3.150.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "PRIME H110M2/FPT SHOP NGOCROI1611_SHOP"],
                ["CPU", "I5 6600 SHOP MÁY TÍNH LHP"],
                ["Tản", "TẢN ID-COOLING SE-903-XT BLACK SHOP HOÀNG HÀ PC"],
                ["RAM", "8GB DDR4 GSKILL BUSS 2666 SHOP PC_LAPTOPS"],
                ["VGA", "GTX 960 2G D5 SHOP TOANVOHONG"],
                ["SSD", "SSD SATA 120GB SK80% SHOP ĐỒ CÔNG NGHỆ THÔNG MINH"],
                ["Nguồn", "NGUỒN GAMDIAS AURA GP550 550W SHOP NGUYỄN VŨ STORE"],
                ["Case", "CASE HUNTKEY S900 BLACK SHOP BLACKSHEEP COMPUTER"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "3.150.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                 ["Mainboard", "ASROCK H310CM-HDV SHOP PHUKIENVIETNAM"],
                ["CPU", "I3 9100F SHOP BẢO AN TECH SHOP"],
                ["Tản", "TẢN COOLER MASTER HYPER 212 LE SHOP KHOHANGCONGNGHE."],
                ["RAM", "KINGMAX 8GB DDR4 ZEUS BUS 2400 SHOP NGUYENHAINAM15102016"],
                ["VGA", "GTX 770 2G D5 SHOP MAYTINHCB"],
                ["SSD", "SSD SATA 128GB SK90% SHOP SHOPCUACHIN"],
                ["Nguồn", "NGUỒN AC550 FR 550W SHOP NGUYỄN VŨ STORE"],
                ["Case", "CASE XIGMATEK AQUA MS SHOP MPCG SHOP"]
            ]
        },

         {
            name: "X99",
            price: "3.160.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR3 SHOP XEON THANH HÓA"],
                ["CPU", "E5 2676 V3 SHOP THƯƠNG KHUNG"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE."],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "X99",
            price: "3.160.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR3 SHOP XEON THANH HÓA"],
                ["CPU", "E5 2676 V3 SHOP THƯƠNG KHUNG"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR3 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 760 2G D5 SHOP TAI2443"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE."],
                ["Case", "CASE XIGMATEK XS-19-MATX SHOP PHÚC LÂM COMPUTER"]
            ]
        },

        
         {
            name: "CPU Mod",
            price: "3.250.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H110 SHOP BK COMPUTER"],
                ["CPU", "E3 1220 V5 SHOP GUYOUNG COMPUTER"],
                ["Tản", "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 950 2G D5 1FAN SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN FPS SAGA 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Tà Đạo 30HX",
            price: "3.800.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H310 LỖI 2-3 USB CÓ NVME SHOP BÃO PC"],
                ["CPU", "I3 8100 SHOP ANH THƯ PC"],
                ["Tản", "TẢN STOCK INTEL LÕI ĐỒNG SHOP MAYTINHBAN_PC"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB TRM SK99% SHOP SHOPCUACHIN"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
         {
            name: "AMD",
            price: "3.800.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "A320 SHOP LINHKIENVIETNAM"],
                ["CPU", "Ryzen 5 2600 SHOP XEON THANH HÓA"],
                ["Tản", "TẢN STOCK AMD SHOP ĐĂNG KHÔI STORE"],
                ["RAM", "8GB DDR4 AMD CÓ TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN CYCLONE II SERIES SHOP MÁY TÍNH MINH HUY"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }
        
       
    ],


    4: [
        {
            name: "Chính Đạo",
            price: "4.200.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I3 9100F SHOP ANH THƯ PC"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 950 2G D5 1FAN SHOP TOANVOHONG"],
                ["SSD", "SSD SATA 128GB SK89% SHOP KV.PC"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "4.200.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "H110 MÁY BỘ SHOP LINH KIEN VI TINH 9X"],
                ["CPU", "I5 6600 SHOP MT-HAITRIEU"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 1060 3G D5 SHOP STAR-PC"],
                ["SSD", "SSD SATA 240GB EEKOO SHOP PHỤ KIỆN 5T"],
                ["Nguồn", "NGUỒN MSI MAG A500N-H 500W SHOP MPCG SHOP"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },
        {
            name: "Chính Đạo",
            price: "4.200.000đ",
            badge: "🔥 ĐÁNG MUA",
            parts: [
                ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I3 9100F SHOP ANH THƯ PC"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 1060 3G D5 SHOP STAR-PC"],
                ["SSD", "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },
         {
            name: "Tà Đạo 30HX",
            price: "4.750.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I5 9500 SHOP ANH THƯ PC"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB LEOPARD SK90% SHOP TEACHCARE"],
                ["Nguồn", "NGUỒN COOLER MASTER RS-500-ACPB-M3 500W SHOP KHOHANGCONGNGHE."],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        },

        {
            name: "X99",
            price: "4.830.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232"],
                ["CPU", "E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 660 2G D5 SHOP RACHGIATECH"],
                ["SSD", "SSD SATA 128GB SK89% SHOP KV.PC"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },

        {
            name: "Tà Đạo 30HX",
            price: "4.750.000đ",
            badge: "🎮 GAMING",
            parts: [
                 ["Mainboard", "H310 SHOP NGOCROI"],
                ["CPU", "I3 9100 SHOP ANH THƯ PC"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 120GB SK95% SHOP LINH KIỆT ĐIỆN TỬ SHOP_36"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC"],
                ["Case", "ĐẾ BẮT MAIN"]
            ]
        }
        
    ],


    5: [
         {
            name: "X99",
            price: "4.830.000đ",
            badge: "💰 GIÁ RẺ",
            parts: [
                 ["Mainboard", "X99 DDR4 SHOP VI TÍNH GIA PHÁT 232"],
                ["CPU", "E5 2680 V4 SHOP VI TÍNH CƯỜNG PHÁT"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR4 ECC KHÔNG TẢN SHOP V_STORE01"],
                ["VGA", "GTX 960 2G D5 SHOP QUYETTIEN COMPUTER"],
                ["SSD", "SSD SATA 128GB SK89% SHOP KV.PC"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE VSP 2896 SHOP TECH PHƯƠNG ĐÔNG"]
            ]
        },
        {
            name: "Tà Đạo 30HX",
            price: "5.000.000đ",
            parts: [
                 ["Mainboard", "H410 SHOP NGOCROI"],
                ["CPU", "I3 10100 SHOP GLB STORE"],
                ["Tản", "TẢN A200 PLUS SHOP ĐỨC ANH COMPUTER SÀI GÒN"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 128GB NGẪU NHIÊN SHOP ANH THƯ COMPUTER"],
                ["Nguồn", "NGUỒN SAMA 630-500W SHOP LINHKIENVIETNAM"],
                ["Case", "CASE VSP V2896 SHOP BLACKSHEEP COMPUTER"]
            ]
        },

       
    ],


    6: [
        {
            name: "Chính Đạo",
            price: "6.000.000đ",
            parts: [
                ["Mainboard", "H510 SHOP DANGQUYEN COMPUTER"],
                ["CPU", "I3 10105F SHOP BÃO PC"],
                ["Tản", "TẢN K400 SHOP ĐỨC ANH COMPUTER"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "GTX 1060 3G D5 SHOP STAR-PC"],
                ["SSD", "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN ANDYSON 500W SHOP TIN HỌC THÀNH MINH"],
                ["Case", "CASE ATX GIPCO SHOP SAOBACKINHDOANH"]
            ]
        },

        {
            name: "Chính Đạo",
            price: "6.000.000đ",
            parts: [
                ["Mainboard", "H510 SHOP DANGQUYEN COMPUTER"],
                ["CPU", "I5 10400 SHOP HAITRIEUCOMPUTER"],
                ["Tản", "TẢN CR1000 HOẶC TẢN CENTAUR CT AIR 07 SHOP LINH KIỆN PC - 2ND"],
                ["RAM", "2X8GB DDR4 KHÔNG TẢN SHOP NGUYENHAINAM"],
                ["VGA", "CMP 30HX"],
                ["SSD", "SSD SATA 120GB SK90% SHOP DAHUA HIKVISION STORE VN"],
                ["HDD", "HDD 500GB SHOP PHUKIEN_DIENTHOAI_GIASI"],
                ["Nguồn", "NGUỒN FPS HEXA 500W SHOP TRỌNG TÍN PC"],
                ["Case", "CASE ATX GIPCO SHOP SAOBACKINHDOANH"]
            ]
        }
    ],

   
    7: [
        {
            name: "Gaming Hiệu Năng",
            price: "7.684.000đ",
            badge: "🔥 CẤU HÌNH PC ỔN ĐỊNH",
            parts: [
                ["Mainboard", "GIGABYTE H610M D2H DDR4 SHOP LINH KIEN PC 2HANDLAND"],
                ["CPU", "I3 12100F SHOP GEARS01"],
                ["Tản", "TẢN CR1000 CŨ SHOP LINH PHỤ KIỆN HÀ NỘI"],
                ["RAM", "2X8GB DDR4/2666 KLLISRE SHOP XSTAR STORE HN"],
                ["VGA", "GALAX GTX 1060 3G D5 SHOP HOANGHIEPCOMPUTER"],
                ["SSD", "SSD SATA 256GB LEXAR NS100 SHOP LADOO STORE"],
                ["Nguồn", "NGUỒN AC550 FR 550W SHOP NGỌC TUYỀN COMPUTER (NTC)"],
                ["Case", "CASE XIGMATEK STAR 3F 4 FAN SHOP BLACKSHEEP COMPUTER"]
            ]
        }
    ]

}

const fpsDatabase = {

    

    "CMP 30HX": {

    valorant: [180, 150, 120],
    lol: [220, 180, 150],
    minecraft: [180, 150, 120],
    minecraftShader: [90, 65, 45],
    deltaforce: [75, 55, 40],
    cs2: [120, 95, 75],
    genshin: [80, 60, 45],
    honkai: [75, 55, 40],
    wukong: [35, 27, 20],

    freefire: [120, 100, 80],
    wuthering: [35, 27, 20],
    callofduty: [40, 30, 22],
    roblox: [160, 140, 120]

},

    "GTX 960 2G D5": {

    valorant: [170, 140, 110],
    lol: [200, 165, 135],
    minecraft: [160, 130, 100],
    minecraftShader: [70, 50, 35],
    deltaforce: [55, 42, 32],
    cs2: [100, 80, 60],
    genshin: [65, 50, 38],
    honkai: [60, 45, 35],
    wukong: [25, 20, 15],

    freefire: [110, 90, 70],
    wuthering: [30, 23, 17],
    callofduty: [32, 25, 18],
    roblox: [145, 125, 105]

},

    "GTX 950 2G D5": {

    valorant: [160, 125, 95],
    lol: [180, 150, 120],
    minecraft: [145, 115, 90],
    minecraftShader: [60, 43, 30],
    deltaforce: [45, 34, 25],
    cs2: [90, 70, 55],
    genshin: [55, 42, 32],
    honkai: [50, 38, 28],
    wukong: [22, 17, 13],

    freefire: [100, 80, 60],
    wuthering: [25, 19, 14],
    callofduty: [27, 21, 16],
    roblox: [130, 110, 90]

},

    "GTX 660 2G D5": {

    valorant: [140, 110, 85],
    lol: [160, 135, 110],
    minecraft: [125, 100, 75],
    minecraftShader: [50, 35, 25],
    deltaforce: [38, 29, 22],
    cs2: [70, 55, 42],
    genshin: [45, 35, 27],
    honkai: [42, 32, 24],
    wukong: [18, 14, 10],

    freefire: [85, 68, 52],
    wuthering: [20, 15, 11],
    callofduty: [22, 17, 13],
    roblox: [115, 95, 78]

},

    "GTS 450": {

    valorant: [85, 65, 50],
    lol: [100, 85, 70],
    minecraft: [75, 60, 48],
    minecraftShader: [30, 22, 16],
    deltaforce: [20, 16, 12],
    cs2: [40, 32, 25],
    genshin: [25, 19, 14],
    honkai: [23, 18, 13],
    wukong: [10, 8, 6],

    freefire: [55, 42, 32],
    wuthering: [12, 9, 7],
    callofduty: [14, 10, 7],
    roblox: [80, 65, 52]

},

    "GT 730 2GB": {

    valorant: [65, 50, 38],
    lol: [80, 65, 50],
    minecraft: [60, 48, 38],
    minecraftShader: [25, 18, 13],
    deltaforce: [15, 11, 8],
    cs2: [30, 24, 18],
    genshin: [20, 15, 11],
    honkai: [18, 14, 10],
    wukong: [8, 6, 4],

    freefire: [45, 35, 27],
    wuthering: [8, 6, 4],
    callofduty: [10, 8, 6],
    roblox: [65, 52, 42]

},

    "Vega 8": {

    valorant: [90, 70, 50],
    lol: [110, 90, 70],
    minecraft: [80, 65, 50],
    minecraftShader: [35, 26, 18],
    deltaforce: [25, 19, 14],
    cs2: [45, 35, 25],
    genshin: [30, 23, 17],
    honkai: [28, 21, 16],
    wukong: [10, 8, 6],

    freefire: [60, 48, 36],
    wuthering: [15, 11, 8],
    callofduty: [15, 11, 8],
    roblox: [90, 72, 58]

}

}

const fpsGames = [

    {
        id: "valorant",
        name: "Valorant",
        icon: "images/valorant.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "lol",
        name: "Liên Minh Huyền Thoại",
        icon: "images/lol.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "minecraft",
        name: "Minecraft",
        icon: "images/minecraft.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "minecraftShader",
        name: "Minecraft + Shader",
        icon: "images/minecraft.png",
        description: "Shader nhẹ / vừa / nặng"
    },

    {
        id: "deltaforce",
        name: "Delta Force",
        icon: "images/deltaforce.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "cs2",
        name: "Counter-Strike 2",
        icon: "images/cs2.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "genshin",
        name: "Genshin Impact",
        icon: "images/genshin.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "honkai",
        name: "Honkai: Star Rail",
        icon: "images/honkai.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "wukong",
        name: "Black Myth: Wukong",
        icon: "images/wukong.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "freefire",
        name: "Free Fire",
        icon: "images/freefire.png",
        description: "Giả lập — Low / Medium / High"
    },

    {
        id: "wuthering",
        name: "Wuthering Waves",
        icon: "images/wuthering.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "callofduty",
        name: "Call of Duty",
        icon: "images/callofduty.png",
        description: "1080p — Low / Medium / High"
    },

    {
        id: "roblox",
        name: "Roblox",
        icon: "images/roblox.png",
        description: "1080p — Low / Medium / High"
    }

]

const phucExtraGames=[
{
    id: "fortnite",
    name: "Fortnite",
    icon: "images/fortnite.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "gta5",
    name: "GTA V",
    icon: "images/gta5.png",
    description: "1080p — Normal / High / Very High"
},
{
    id: "apex",
    name: "Apex Legends",
    icon: "images/apex.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "dota2",
    name: "Dota 2",
    icon: "images/dota2.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "eldenring",
    name: "Elden Ring",
    icon: "images/eldenring.png",
    description: "1080p — Low / Medium / High"
},
{
    id: "rocketleague",
    name: "Rocket League",
    icon: "images/rocketleague.png",
    description: "1080p — Low / Medium / High"
}
]

const phucExtraFPS={
"CMP 30HX":{fortnite:[150,120,90],gta5:[110,90,70],apex:[125,100,78],dota2:[170,140,115],eldenring:[42,35,28],rocketleague:[180,150,120]},
"GTX 960 2G D5":{fortnite:[125,100,76],gta5:[88,70,55],apex:[105,82,64],dota2:[145,120,98],eldenring:[35,29,23],rocketleague:[150,125,100]},
"GTX 950 2G D5":{fortnite:[110,88,66],gta5:[75,60,47],apex:[88,70,54],dota2:[125,105,85],eldenring:[30,25,20],rocketleague:[130,108,86]},
"GTX 660 2G D5":{fortnite:[90,72,55],gta5:[62,50,39],apex:[70,56,43],dota2:[105,88,72],eldenring:[26,21,17],rocketleague:[110,92,74]},
"GTS 450":{fortnite:[48,38,30],gta5:[35,28,22],apex:[38,30,23],dota2:[62,50,40],eldenring:[15,12,9],rocketleague:[70,56,44]},
"GT 730 2GB":{fortnite:[36,28,21],gta5:[27,21,16],apex:[29,23,18],dota2:[48,39,31],eldenring:[10,8,6],rocketleague:[58,46,36]},
"Vega 8":{fortnite:[58,45,34],gta5:[40,32,25],apex:[45,36,28],dota2:[70,57,45],eldenring:[17,14,11],rocketleague:[75,60,48]}
}

Object.keys(phucExtraFPS).forEach(gpu => {
    if (!fpsDatabase[gpu]) fpsDatabase[gpu] = {};
    Object.assign(fpsDatabase[gpu], phucExtraFPS[gpu]);
});

(function addGTX770FPSReference(){
    const source = fpsDatabase["GTX 960 2G D5"];
    if (!source) return;
    const target = {};
    Object.keys(source).forEach(gameID => {
        const values = source[gameID];
        if (Array.isArray(values)) target[gameID] = values.map(value => Math.max(5, Math.round(value * 0.92)));
    });
    fpsDatabase["GTX 770 2G D5"] = target;
})();

const phucFPSGpuFallback = {

    "GTX 560 1G D5": { source:"GTS 450", scale:1.10 },
    "GTX 650 1G D5": { source:"GTS 450", scale:1.00 },
    "GTX 660 2G D5": { source:"GTX 950 2G D5", scale:.78 },

    "GTX 750 2G D5": { source:"GT 730 2GB", scale:1.18 },
    "GTX 750 Ti 2G D5": { source:"GTX 660 2G D5", scale:.92 },
    "GTX 760 2G D5": { source:"GTX 950 2G D5", scale:.92 },
    "GTX 770 2G D5": { source:"GTX 950 2G D5", scale:1.08 },
    "GTX 780 3G D5": { source:"GTX 960 2G D5", scale:1.02 },

    "GTX 970 4G D5": { source:"GTX 960 2G D5", scale:1.25 },
    "GTX 980 4G D5": { source:"GTX 960 2G D5", scale:1.40 },
    "GTX 980 Ti 6G D5": { source:"GTX 960 2G D5", scale:1.58 },

    "GTX 1050 2G D5": { source:"GTX 960 2G D5", scale:1.00 },
    "GTX 1050 Ti 4G D5": { source:"GTX 960 2G D5", scale:1.10 },
    "GTX 1060 3G D5": { source:"GTX 960 2G D5", scale:1.28 },
    "GTX 1060 6G D5": { source:"GTX 960 2G D5", scale:1.40 },

    "GTX 1630 4G D6": { source:"GTX 960 2G D5", scale:1.00 },
    "GTX 1650 4G D5": { source:"GTX 960 2G D5", scale:1.15 },

    "P104-100": { source:"CMP 30HX", scale:1.08 },
    "CMP 40HX": { source:"CMP 30HX", scale:1.10 }
}
Object.keys(phucFPSGpuFallback).forEach(gpuKey => {
    const config = phucFPSGpuFallback[gpuKey];
    const sourceData = fpsDatabase[config.source];
    if (!sourceData) return;
    if (!fpsDatabase[gpuKey]) fpsDatabase[gpuKey] = {};
    Object.keys(sourceData).forEach(gameID => {
        if (Array.isArray(fpsDatabase[gpuKey][gameID])) return;
        const values = sourceData[gameID];
        if (!Array.isArray(values)) return;
        fpsDatabase[gpuKey][gameID] = values.map(value => Math.max(5, Math.round(value * config.scale)));
    });
});

/* Intel HD 630 — original integrated graphics reference values */
fpsDatabase["Intel HD 630"] = {
    valorant:[45,35,28], lol:[70,55,42], minecraft:[55,42,32], minecraftShader:[15,11,8],
    deltaforce:[10,8,6], cs2:[25,19,14], genshin:[18,14,10], honkai:[16,12,9], wukong:[5,5,5],
    freefire:[40,32,25], wuthering:[7,5,5], callofduty:[9,7,5], roblox:[55,45,35],
    fortnite:[25,19,14], gta5:[22,17,13], apex:[20,15,11], dota2:[42,33,25],
    eldenring:[7,5,5], rocketleague:[45,35,27]
};

const phucGpuFallback = {

    /* =========================
       GTX 700
    ========================= */

    "GTX 750 2G D5": {
        base: "GT 730 2GB",
        scale: 1.18
    },

    "GTX 750 Ti 2G D5": {
        base: "GTX 660 2G D5",
        scale: 0.92
    },

    "GTX 760 2G D5": {
        base: "GTX 950 2G D5",
        scale: 0.92
    },

    "GTX 770 2G D5": {
        base: "GTX 950 2G D5",
        scale: 1.08
    },

    "GTX 780 3G D5": {
        base: "GTX 960 2G D5",
        scale: 1.02
    },


    /* =========================
       GTX 600
    ========================= */

    "GTX 650 1G D5": {
        base: "GT 730 2GB",
        scale: 0.90
    },

    "GTX 560 1G D5": {
        base: "GTS 450",
        scale: 1.12
    },


    /* =========================
       GTX 900
    ========================= */

    "GTX 970 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.25
    },

    "GTX 980 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.40
    },

    "GTX 980 Ti 6G D5": {
        base: "GTX 960 2G D5",
        scale: 1.58
    },


    /* =========================
       GTX 1000
    ========================= */

    "GTX 1050 2G D5": {
        base: "GTX 960 2G D5",
        scale: 0.98
    },

    "GTX 1050 Ti 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.08
    },

    "GTX 1060 3G D5": {
        base: "GTX 960 2G D5",
        scale: 1.32
    },

    "GTX 1060 6G D5": {
        base: "GTX 960 2G D5",
        scale: 1.42
    },


    /* =========================
       GTX 16
    ========================= */

    "GTX 1630 4G D6": {
        base: "GTX 960 2G D5",
        scale: 0.98
    },

    "GTX 1650 4G D5": {
        base: "GTX 960 2G D5",
        scale: 1.12
    },


    /* =========================
       GPU MINING
    ========================= */

    "CMP 40HX": {
        base: "CMP 30HX",
        scale: 1.12
    },

    "P104-100": {
        base: "GTX 960 2G D5",
        scale: 1.22
    }

}
Object.keys(phucGpuFallback).forEach(gpu => {
    const config = phucGpuFallback[gpu];
    const source = fpsDatabase[config.base];
    if (!source) return;
    if (!fpsDatabase[gpu]) fpsDatabase[gpu] = {};
    Object.keys(source).forEach(gameID => {
        const values = source[gameID];
        if (!Array.isArray(values)) return;
        if (Array.isArray(fpsDatabase[gpu][gameID])) return;
        fpsDatabase[gpu][gameID] = values.map(value => Math.max(5, Math.round(value * config.scale)));
    });
});

/* The original source appends the six extended game records to the base game list. */
phucExtraGames.forEach(game => { if (!fpsGames.some(item => item.id === game.id)) fpsGames.push(game); });

function getComponentPrice(name) { return Number(componentPrices[name] || 0); }
function getBuildTotal(build) { return (build.parts || []).reduce((sum, part) => sum + getComponentPrice(part[1]), 0); }
function getDisplayPartName(name) {
    return String(name || '').trim().replace(/\s+SHOP\b.*$/i, '').replace(/\s{2,}/g, ' ').trim();
}
function getShopeeLink(part) {
    const name = Array.isArray(part) ? part[1] : (part && part.fullName);
    const link = shopeeLinks[name];
    return link && /^https?:\/\//i.test(link) && link !== 'https://shopee.vn/' && !/LINK_SHOPEE/i.test(link) ? link : '';
}
function getBuildPart(build, type) {
    const part = (build.parts || []).find(item => String(item[0] || item.type || '').toLowerCase() === String(type).toLowerCase());
    return part ? (Array.isArray(part) ? part[1] : part.fullName) : 'Không có';
}

function getAutoBuildBudget(build){

    // Lấy giá THẬT từ các linh kiện trong build
    const price = getBuildTotal(build);

    if(!price) return 1;

    /*
        QUY TẮC:

        1.000.000 -> PC 1 triệu
        1.999.999 -> PC 1 triệu

        2.000.000 -> PC 2 triệu
        2.999.999 -> PC 2 triệu

        3.000.000 -> PC 3 triệu
        3.999.999 -> PC 3 triệu

        4.000.000 -> PC 4 triệu
        4.999.999 -> PC 4 triệu

        ...
    */

    return Math.max(1, Math.floor(price / 1000000));
}
function autoGroupBuilds(source){
    const grouped = {};

    Object.keys(source || {}).forEach(sourceKey => {

        const list = Array.isArray(source[sourceKey])
            ? source[sourceKey]
            : [];

        list.forEach((build, sourceIndex) => {

            if(!build || typeof build !== "object"){
                return;
            }

            const budget = getAutoBuildBudget(build);

            if(!grouped[budget]){
                grouped[budget] = [];
            }

            grouped[budget].push({
                ...build,
                _autoBudget: budget,
                _sourceGroup: sourceKey,
                _sourceIndex: sourceIndex
            });

        });
    });

    // Sắp xếp cấu hình trong từng mức giá
    // từ rẻ -> đắt
    Object.keys(grouped).forEach(budget => {

        grouped[budget].sort((a, b) => {

            const pa = getBuildTotal(a);
            const pb = getBuildTotal(b);

            if(pa !== pb){
                return pa - pb;
            }

            // Nếu cùng giá thì giữ thứ tự ban đầu
            return Number(a._sourceIndex || 0)
                 - Number(b._sourceIndex || 0);
        });

    });

    return grouped;
}
const builds = autoGroupBuilds(buildsSource);

function getBuildGPU(build){

    if(!build){
        return null;
    }

    const gpu =
        String(
            getBuildPart(build,"VGA") || ""
        ).toUpperCase();

    const cpu =
        String(
            getBuildPart(build,"CPU") || ""
        ).toUpperCase();


    /* =========================================
       NVIDIA GT 400 / 500
    ========================================= */

    if(gpu.includes("GTS 450")){
        return "GTS 450";
    }

    if(gpu.includes("GTX 560")){
        return "GTX 560 1G D5";
    }

    if(gpu.includes("GTX 560 TI")){
        return "GTX 560 1G D5";
    }


    /* =========================================
       NVIDIA GTX 600
    ========================================= */

    if(gpu.includes("GTX 650")){
        return "GTX 650 1G D5";
    }

    if(gpu.includes("GTX 660")){
        return "GTX 660 2G D5";
    }


    /* =========================================
       NVIDIA GTX 700
    ========================================= */

    if(gpu.includes("GTX 750 TI")){
        return "GTX 750 Ti 2G D5";
    }

    if(gpu.includes("GTX 750")){
        return "GTX 750 2G D5";
    }

    if(gpu.includes("GTX 760")){
        return "GTX 760 2G D5";
    }

    if(gpu.includes("GTX 770")){
        return "GTX 770 2G D5";
    }

    if(gpu.includes("GTX 780")){
        return "GTX 780 3G D5";
    }


    /* =========================================
       NVIDIA GTX 900
    ========================================= */

    if(gpu.includes("GTX 950")){
        return "GTX 950 2G D5";
    }

    if(gpu.includes("GTX 960")){
        return "GTX 960 2G D5";
    }

    if(gpu.includes("GTX 970")){
        return "GTX 970 4G D5";
    }

    if(gpu.includes("GTX 980 TI")){
        return "GTX 980 Ti 6G D5";
    }

    if(gpu.includes("GTX 980")){
        return "GTX 980 4G D5";
    }


    /* =========================================
       NVIDIA GTX 1000
    ========================================= */

    if(gpu.includes("GTX 1050 TI")){
        return "GTX 1050 Ti 4G D5";
    }

    if(gpu.includes("GTX 1050")){
        return "GTX 1050 2G D5";
    }

    if(gpu.includes("GTX 1060")){

        if(
            gpu.includes("6G") ||
            gpu.includes("6GB")
        ){
            return "GTX 1060 6G D5";
        }

        return "GTX 1060 3G D5";
    }


    /* =========================================
       NVIDIA GTX 16
    ========================================= */

    if(gpu.includes("GTX 1650")){
        return "GTX 1650 4G D5";
    }

    if(gpu.includes("GTX 1630")){
        return "GTX 1630 4G D6";
    }


    /* =========================================
       NVIDIA GT
    ========================================= */

    if(gpu.includes("GT 730")){
        return "GT 730 2GB";
    }


    /* =========================================
       GPU ĐẶC BIỆT
    ========================================= */

    if(gpu.includes("CMP 30HX")){
        return "CMP 30HX";
    }

    if(gpu.includes("CMP 40HX")){
        return "CMP 40HX";
    }

    if(gpu.includes("P104-100")){
        return "P104-100";
    }


    /* =========================================
       APU
    ========================================= */

    if(
        cpu.includes("2200G") ||
        cpu.includes("3200G") ||
        cpu.includes("2400G") ||
        cpu.includes("3400G") ||
        gpu.includes("VEGA 8")
    ){
        return "Vega 8";
    }


    /* =========================================
       INTEL INTEGRATED — FALLBACK
    ========================================= */

    if(
        cpu.includes("I5 2500") ||
        cpu.includes("I3 8100") ||
        cpu.includes("I3 9100") ||
        cpu.includes("I5 8400") ||
        cpu.includes("I5 8500") ||
        cpu.includes("I5 9400")
    ){

        return "Intel HD 630";
    }


    return null;
}
function getNearestFPSGPU(gpu){

    const name = String(gpu || "").toUpperCase();

    if(name.includes("GTX 560")) return "GTS 450";
    if(name.includes("GTX 650")) return "GTS 450";
    if(name.includes("GTX 660")) return "GTX 950 2G D5";
    if(name.includes("GTX 750 TI")) return "GTX 660 2G D5";
    if(name.includes("GTX 750")) return "GT 730 2GB";
    if(name.includes("GTX 760")) return "GTX 950 2G D5";
    if(name.includes("GTX 770")) return "GTX 950 2G D5";
    if(name.includes("GTX 780")) return "GTX 960 2G D5";
    if(name.includes("GTX 970")) return "GTX 960 2G D5";
    if(name.includes("GTX 980")) return "GTX 960 2G D5";
    if(name.includes("GTX 1050")) return "GTX 960 2G D5";
    if(name.includes("GTX 1060")) return "GTX 960 2G D5";
    if(name.includes("GTX 1650")) return "GTX 960 2G D5";
    if(name.includes("P104")) return "CMP 30HX";
    if(name.includes("CMP")) return "CMP 30HX";
    if(name.includes("VEGA")) return "Vega 8";
    if(name.includes("INTEL HD")) return "Intel HD 630";

    return null;
}
function getCPUFactor(cpu) {
    const name = String(cpu || "").toUpperCase();

    /*
      Hệ số bảo thủ cho CPU cũ/yếu hơn mức tham chiếu.
      CPU không được cộng FPS tùy tiện chỉ vì tên đời mới hơn.
      Đây vẫn là hệ số ước tính, không thay thế benchmark theo đúng CPU.
    */
    if (name.includes("I5 2500")) return 0.90;
    if (name.includes("E5 2676")) return 0.92;
    if (name.includes("E5 2680")) return 0.94;
    if (name.includes("I5 4690")) return 0.96;
    if (name.includes("I5 6600")) return 0.97; // H110M2/FPT + i5-6600: hệ số thận trọng, không phải FPS benchmark riêng
    if (name.includes("I5 6500")) return 0.97;
    if (name.includes("I3 8100")) return 0.95;
    if (name.includes("I3 9100")) return 0.97;
    if (name.includes("I3 10100")) return 1.00;
    if (name.includes("I5 9500")) return 1.00;
    if (name.includes("E3 1230")) return 0.96;
    if (name.includes("RYZEN 3 2200G")) return 0.94;
    if (name.includes("RYZEN 5 2600")) return 0.98;

    // CPU chưa nhận diện: không tự cộng hiệu năng.
    return 0.96;
}
function getRAMFactor(ram) {
    const name = String(ram || "").toUpperCase();

    // RAM chủ yếu ảnh hưởng giật/khựng và 1% low; hệ số này chỉ là ước tính thận trọng.
    if (name.includes("2X4GB")) return 0.92;
    if (name.includes("8GB")) return 0.97;
    if (name.includes("16GB") || name.includes("2X8GB")) return 1.00;
    return 0.94;
}
function getStorageFactor(build) {
    // SSD/HDD ảnh hưởng chủ yếu thời gian tải; không tự nhân/chia FPS trung bình.
    return 1.00;
}
function getBuildFPS(build, gameID){

    if(!build){
        return null;
    }

    const gpu =
        getBuildGPU(build);

    if(!gpu){
        return null;
    }

    let database =
        fpsDatabase[gpu];


    /* =========================================
       GPU CHƯA CÓ DATABASE
       → tìm GPU gần nhất
    ========================================= */

    if(!database){

        const fallbackGPU =
            getNearestFPSGPU(gpu);

        if(fallbackGPU){
            database =
                fpsDatabase[fallbackGPU];
        }

    }


    if(!database){
        return null;
    }


    const baseFPS =
        database[gameID];

    if(!Array.isArray(baseFPS)){
        return null;
    }


    const cpu =
        getBuildPart(build,"CPU");

    const ram =
        getBuildPart(build,"RAM");


    const cpuFactor =
        getCPUFactor(cpu);

    const ramFactor =
        getRAMFactor(ram);


    const storageFactor =
    getStorageFactor(build);


/* =========================================
   HỆ SỐ TỔNG

   GPU = database gốc
   CPU = ảnh hưởng CPU-bound
   RAM = ảnh hưởng nhẹ
   SSD/HDD = ảnh hưởng rất nhẹ
========================================= */

const factor =
    cpuFactor *
    ramFactor *
    storageFactor;


    const average =
        baseFPS.map(fps=>{

            return Math.max(
                5,
                Math.round(
                    fps * factor
                )
            );

        });


    // Mô hình 1% Low tham khảo theo nhóm tải game; không phải số đo benchmark.
    // Game eSports thường có độ dao động thấp hơn; game thế giới mở/AAA dao động lớn hơn.
    const lowFactorByGame = {
        valorant:.78, lol:.80, minecraft:.72, minecraftShader:.68,
        deltaforce:.66, cs2:.70, genshin:.74, honkai:.76,
        wukong:.62, freefire:.76, wuthering:.64, callofduty:.62,
        roblox:.72, fortnite:.68, gta5:.68, apex:.66,
        dota2:.72, eldenring:.68, rocketleague:.78
    };
    const lowFactor = lowFactorByGame[gameID] || .70;
    const low1Percent = average.map(fps => Math.max(5, Math.round(fps * lowFactor)));


    return {

        average,

        low1Percent

    };

}

function classifyBuild(build) {
    const name = String(build.name || '').toLowerCase();
    const mainboard = String(getBuildPart(build, 'Mainboard') || '').toLowerCase();
    const cpu = String(getBuildPart(build, 'CPU') || '').toLowerCase();
    const gpu = String(getBuildPart(build, 'VGA') || '').toLowerCase();
    const allParts = (build.parts || []).map(part => String(part[1] || '').toLowerCase()).join(' ');

    // X99 has the highest priority: an X99 system must never fall into another category.
    if (/x99/.test(mainboard) || /x99/.test(name) || /x99/.test(allParts)) return 'x99';

    // Respect an explicit category on future source records when X99 did not take priority.
    const explicitCategory = String(build.category || '').trim().toLowerCase();
    if (['chinh-dao', 'ta-dao', 'x99'].includes(explicitCategory)) return explicitCategory;

    // Tà Đạo indicators: specialized mining GPUs and known modification-oriented CPU examples.
    const specializedGpu = /(?:cmp\s*)?(?:30|40)\s*hx|p104(?:\s*[-]?\s*100)?|p106(?:\s*[-]?\s*100)?/.test(gpu);
    const modifiedCpu = /e5\s*[-]?\s*1230\s*v5|e3\s*[-]?\s*1220\s*v5/.test(cpu);
    if (/tà\s*đạo|ta\s*dao|cpu\s*mod/.test(name) || specializedGpu || modifiedCpu) return 'ta-dao';

    return 'chinh-dao';
}

function makeBuildRecord(build, sourceGroup, sourceIndex) {
    const parts = (build.parts || []).map((part, index) => {
        const fullName = String(part[1] || '').trim();
        return {
            id: `part-${sourceGroup}-${sourceIndex}-${index}`,
            type: String(part[0] || 'Linh kiện'),
            fullName,
            displayName: getDisplayPartName(fullName),
            price: getComponentPrice(fullName),
            shopeeUrl: getShopeeLink(part)
        };
    });
    return {
        id: `pc-${sourceGroup}-${sourceIndex + 1}`,
        category: classifyBuild(build),
        name: String(build.name || 'Cấu hình PC'),
        sourcePriceLabel: String(build.price || ''),
        badge: String(build.badge || ''),
        sourceGroup: String(sourceGroup),
        sourceIndex,
        totalPrice: parts.reduce((sum, part) => sum + Number(part.price || 0), 0),
        parts
    };
}

const PC_BUILDS = Object.entries(buildsSource).flatMap(([group, list]) =>
    (Array.isArray(list) ? list : []).map((build, index) => makeBuildRecord(build, group, index))
);

// ADD NEW PC CONFIGURATIONS HERE
// Add future configurations directly to PC_BUILDS using this shape:
// PC_BUILDS.push({
//   id: 'pc-new-001', category: 'chinh-dao', name: 'Tên cấu hình', totalPrice: 0,
//   parts: [{ type: 'CPU', fullName: 'TÊN GỐC ĐẦY ĐỦ', displayName: 'Tên hiển thị', price: 0, shopeeUrl: '' }]
// });

// GAME AND FPS DATABASE — original image paths and the original [LOW, MEDIUM, HIGH] order.
const FPS_GAMES = fpsGames.map(game => ({ ...game }));

window.PHUC_PC_DATA = {
    componentPrices, shopeeLinks, buildsSource, builds, PC_BUILDS,
    fpsDatabase, fpsGames: FPS_GAMES,
    phucExtraGames, phucExtraFPS, phucGpuFallback, phucFPSGpuFallback,
    getComponentPrice, getDisplayPartName, getShopeeLink, getBuildTotal,
    getBuildPart, getBuildGPU, getBuildFPS, classifyBuild
};
})();
v
