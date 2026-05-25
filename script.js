
        let soCuoiMasanVien = 8; 


        // HÀM 1: TỰ ĐỘNG ẨN/HIỆN Ô NHẬP KHI CHỌN LĨNH VỰC "KHÁC"
        function kiemTraLinhVucKhac() {
            let luaChon = document.getElementById("txtLinhVuc").value; 
            // Lấy nguyên cái ô nhập text ẩn dưới ra để xử lý
            let oNhapKhac = document.getElementById("oLinhVucKhac");
            
            if (luaChon === "Khác") {
                oNhapKhac.style.display = "block"; // Biến display thành block để nó HỆN lên màn hình
                document.getElementById("txtLinhVucKhac").required = true; // Bắt buộc phải gõ chữ, không được bỏ trống
            } else {
                oNhapKhac.style.display = "none";  // Biến display thành none để ẨN giấu nó đi
                document.getElementById("txtLinhVucKhac").required = false; // Không bắt buộc gõ chữ nữa
            }
        }


        // [HÀM 2]: XỬ LÝ SỰ KIỆN KHI NGƯỜI DÙNG BẤM NÚT GỬI FORM (NỘP Ý TƯỞNG)
        document.getElementById("formKhoiNghiep").onsubmit = function(event) {
            // Chặn không cho trang web tự động load lại (mất dữ liệu). Lệnh sống còn của Form Submit!
            event.preventDefault();
            
            // Dùng .value để lấy đống chữ/số mà người ta vừa gõ vào các ô nhập
            let tenYTuong = document.getElementById("txtTen").value;
            let nganSachYTuong = document.getElementById("txtNganSach").value;
            let linhVucYTuong = document.getElementById("txtLinhVuc").value;
            
            // KIỂM TRA ĐẶC BIỆT: Nếu chọn mục "Khác...", ta lấy chữ ở ô tự gõ thay vào biến Lĩnh vực
            if (linhVucYTuong === "Khác") {
                linhVucYTuong = document.getElementById("txtLinhVucKhac").value;
            }
            
            // TÍNH NĂNG BỔ SUNG: Báo lỗi nếu ngân sách lớn hơn 15 triệu
            let nganSachSo = Number(nganSachYTuong); // Ép từ kiểu chữ sang kiểu số để so sánh lớn/nhỏ
            if (nganSachSo > 15) {
                alert("Dự án cần có lộ trình gọi vốn rõ ràng"); // Hiện hộp thoại thông báo nổi lên màn hình
            }
            
            // CỘNG CHUỖI HTML: Tạo một hàng dòng mới <tr> chứa các ô dữ liệu tương ứng <td>
            let dongMoi = "<tr>" +
                            "<td>" + tenYTuong + "</td>" +
                            "<td>" + linhVucYTuong + "</td>" +
                            "<td>" + nganSachYTuong + " Triệu VNĐ</td>" +
                          "</tr>";
            
            // Lấy cái thân bảng ra để chuẩn bị nhét dữ liệu vào
            let bang = document.getElementById("danhSachDuAn");
            
            // RÀNG BUỘC ĐỊNH DANH: Kiểm tra mã số sinh viên chẵn hay lẻ bằng phép chia lấy dư % 2
            if (soCuoiMasanVien % 2 !== 0) {
                // Nếu dư khác 0 (Số Lẻ): Xếp dòng mới LÊN TRƯỚC dòng cũ (Đẩy lên đầu bảng)
                bang.innerHTML = dongMoi + bang.innerHTML; 
            } else {
                // Nếu dư bằng 0 (Số Chẵn): Cộng dòng mới RA ĐẰNG SAU dòng cũ (Đẩy xuống cuối bảng)
                // Hiện tại mssv kết thúc bằng số 8 nên bài của cậu sẽ luôn chạy vào nhánh này!
                bang.innerHTML = bang.innerHTML + dongMoi; 
            }
            
            // DỌN DẸP FORM: Nhập xong thì xóa sạch chữ trong các ô đi để người ta nhập lượt tiếp theo
            document.getElementById("formKhoiNghiep").reset();
            // Ẩn lại cái ô nhập "Khác" đi (đề phòng lúc nãy người ta vừa mở nó lên)
            document.getElementById("oLinhVucKhac").style.display = "none"; 
        };


        // [HÀM 3]: ĐỒNG HỒ CHẠY THỜI GIAN THẬT (ĐÃ SỬA LỖI ĐỀ BÀI)
        function updateClock() {
            let now = new Date(); // Tạo một đối tượng thời gian lấy giờ máy tính hiện tại
            
            // SỬA LỖI 1: Phải có dấu ngoặc tròn () ở cuối thì hàm mới chạy để lấy giá trị số
            let gio = now.getHours();
            let phut = now.getMinutes();
            let giay = now.getSeconds();
            
            // Đổ cái chuỗi thời gian vừa nối được vào trong cái thẻ có id="clock"
            document.getElementById("clock").innerHTML = gio + ":" + phut + ":" + giay;
        }
        
        // SỬA LỖI 2: Chỉ viết tên hàm updateClock (không có dấu ngoặc tròn) để nó tự lặp lại sau mỗi 1000 miligiây (1 giây)
        setInterval(updateClock, 1000);
   
