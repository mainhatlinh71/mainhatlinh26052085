/* Nội dung trình bày trên trang. Không cần máy chủ hay thư viện ngoài.
   Mỗi bài có một mảng ảnh theo thứ tự xem. Ảnh ở cùng thư mục với trang, thêm tiền tố bai-N- khi hiển thị.
   Để thay ảnh, sửa tên tệp và chú thích ở cuối tệp này, hoặc thay ảnh cùng tên. */
'use strict';

// Tạo liên kết học thuật, bảng có nhãn cột trên cả màn hình nhỏ.
const source = (url, title) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>`;
function comparison(headings, rows) {
  const heading = headings.map(label => `<th scope="col">${label}</th>`).join('');
  const body = rows.map(row => '<tr>' + row.map((value, i) =>
    `<td data-label="${headings[i]}">${/^[ABC] · \d+\/10$/.test(value) ? '<span class="rating grade-'+value[0]+'">'+value+'</span>' : value}</td>`).join('') + '</tr>').join('');
  return `<div class="data"><table><thead><tr>${heading}</tr></thead><tbody>${body}</tbody></table></div>`;
}

// Nội dung các bài được biên tập từ hai tệp PDF và năm tệp Word.
const projects = [
{
    id:1, color:'blue', icon:'folder',
    short:'Quản lý tệp và thư mục',
    preview:'Tạo, đổi tên và di chuyển tệp ghi chú trên iPad với iCloud Drive.',
    title:'Thao tác cơ bản với tệp tin và thư mục',
    chapter:'Máy tính và các thiết bị ngoại vi', task:'Bài tập 1 · Mục 1.4',
    summary:'Em tạo một tệp ghi chú trên iPad và theo dõi vị trí của tệp qua chín bước. Sau khi chuyển tệp vào thư mục con, em thử xóa tệp rồi tìm lại trong mục Đã xóa gần đây.',
    goals:[
      'Tạo thư mục thực hành và đặt tên để nhận ra tệp ghi chú.',
      'Phân biệt sao chép với di chuyển bằng cách đối chiếu thư mục ban đầu và thư mục đích.',
      'Tìm hai lựa chọn khôi phục và xóa vĩnh viễn.'
    ],
    tools:['Tệp trên iPad','iCloud Drive'],
    steps:[
      'Em mở ứng dụng <strong>Tệp</strong> và tạo thư mục <strong>ThucHanh_Mai Nhật Linh</strong> trên iCloud Drive.',
      'Em tạo một văn bản trống rồi đổi tên thành <strong>GhiChuQuanTrong</strong>.',
      'Trong thư mục thực hành, em tạo thư mục con <strong>TaiLieu</strong>.',
      'Em mở trình đơn của tệp để chọn cách sao chép hoặc di chuyển, rồi vào TaiLieu để kiểm tra tệp vừa chuyển.',
      'Em đưa tệp vào thùng rác, kiểm tra thư mục trống rồi mở <strong>Đã xóa gần đây</strong> để xem các lựa chọn xử lý tệp.'
    ],
    body:`<h4>Tệp ghi chú nằm ở đâu?</h4>
      <div class="panel"><p>iCloud Drive → ThucHanh_Mai Nhật Linh → TaiLieu → <strong>GhiChuQuanTrong</strong></p></div>
      <p>Em đặt tên thư mục ngoài theo bài thực hành và họ tên của mình. Bên trong, tên TaiLieu cho biết nơi lưu tài liệu, còn GhiChuQuanTrong gợi nội dung của tệp. Em viết hoa chữ đầu mỗi từ để đọc hai tên viết liền. Khi chia sẻ thư mục thực hành, phần họ tên giúp phân biệt bài của em với bài của các bạn.</p>
      <h4>Đối chiếu vị trí của tệp qua từng ảnh</h4>
      <ul>
        <li>Ở ảnh 5, tệp ghi chú nằm cạnh thư mục TaiLieu. Thư mục này còn trống.</li>
        <li>Ở ảnh 7, khi mở TaiLieu, em thấy GhiChuQuanTrong có dung lượng 4 KB.</li>
        <li>Ở ảnh 8, TaiLieu đã trống. Ảnh 9 cho thấy tệp trong mục Đã xóa gần đây với hai lựa chọn <strong>Xóa bây giờ</strong> và <strong>Khôi phục</strong>.</li>
      </ul>`,
    product:'Chín ảnh chụp trên iPad ghi lại quá trình từ lúc mở ứng dụng Tệp đến khi xem các lựa chọn sau khi xóa.',
    analysis:'Cả sao chép và di chuyển đều có thể khiến tệp xuất hiện trong TaiLieu. Để phân biệt hai thao tác, em cần kiểm tra thêm xem thư mục ban đầu còn giữ tệp hay không.',
    strength:'Em theo dõi được cùng một tệp qua tên, dung lượng và vị trí hiển thị.',
    limit:'Ảnh chụp có cảnh báo iCloud gần đầy nên em chưa thể xác nhận tệp đã đồng bộ.',
    lesson:'Trước khi xóa, em cần mở thư mục đích và kiểm tra lại tệp muốn giữ.',
    integrity:'Ảnh cuối ghi lại hai lựa chọn xử lý tệp. Em chưa có ảnh xác nhận đã xóa vĩnh viễn hay khôi phục tệp.',
    exhibit:'Cấu trúc thư mục trên iPad', caption:'Từ lúc tạo tệp đến khi mở mục Đã xóa gần đây.', cover:4, samples:[6], rows:[2,2,2,1,2]
  },
  {
    id:2, color:'pink', icon:'search',
    short:'Tìm kiếm và đánh giá thông tin học thuật',
    preview:'Đối chiếu 15 nguồn về hiệu quả và rủi ro khi ngân hàng Việt Nam chuyển đổi số.',
    title:'Tìm kiếm và đánh giá thông tin học thuật',
    chapter:'Khai thác dữ liệu và thông tin', task:'Bài tập 2 · Mục 2.4',
    summary:'Em tìm hiểu mối liên hệ giữa chuyển đổi số, hiệu quả sử dụng nguồn lực và rủi ro tài chính của ngân hàng thương mại Việt Nam. Từ bảng 10 mục ban đầu, em mở rộng việc tìm kiếm và chọn 15 tài liệu cho báo cáo.',
    goals:[
      'Tìm nghiên cứu bằng tiếng Việt và tiếng Anh về chuyển đổi số trong ngân hàng Việt Nam.',
      'Đánh giá từng nguồn theo năm tiêu chí và nêu rõ giới hạn khi sử dụng.',
      'Đối chiếu mẫu nghiên cứu và cách đo trước khi so sánh các kết quả.'
    ],
    tools:['Google','Google Scholar','IDEAS/RePEc','VJOL','SpringerLink','Thư viện UEH'],
    steps:[
      'Em tìm <strong>“fintech trong ngân hàng”</strong> trên Google và <strong>“Fintech ngân hàng Việt Nam”</strong> trên Google Scholar để nhận diện các bài viết cùng chủ đề.',
      'Trên IDEAS/RePEc, em tìm <strong>“bank risk-taking”</strong> và <strong>“bank efficiency”</strong> kèm <strong>“Vietnam”</strong> để đi sâu vào rủi ro và hiệu quả hoạt động.',
      'Trên VJOL, em dùng hai cụm <strong>“đầu tư công nghệ thông tin”</strong> và <strong>“hiệu quả ngân hàng”</strong> để tìm các nghiên cứu tiếng Việt.',
      'Em đối chiếu bài báo với trang tạp chí, tra sách trên SpringerLink và bổ sung tài liệu từ UEH, World Bank, Ủy ban Basel và Ngân hàng Nhà nước.',
      'Em loại nội dung quảng bá, câu trả lời tự động và bản trùng nhan đề hoặc DOI. Trong 15 tài liệu giữ lại, có 8 bài báo định lượng.'
    ],
    body:`<h4>Em đánh giá nguồn như thế nào?</h4>
      <p>Em chọn tài liệu công bố từ năm 2018 đến ngày 26/12/2026. Các nghiên cứu định lượng ở cấp ngân hàng dùng dữ liệu trong giai đoạn 2008–2024.</p>
      <p>Em chấm từ 0 đến 2 điểm cho từng tiêu chí gồm chuyên môn tác giả, nơi công bố, phương pháp, khả năng truy nguyên trích dẫn và tính cập nhật. Để xét độ mới, em dùng năm cuối của dữ liệu hoặc năm xuất bản nếu tài liệu không có kỳ quan sát.</p>
      <ul>
        <li><strong>Hạng A · 9–10 điểm</strong> gồm 8 nguồn rất đáng tin cậy.</li>
        <li><strong>Hạng B · 7–8 điểm</strong> gồm 6 nguồn cần nêu điều kiện khi sử dụng.</li>
        <li><strong>Hạng C · 5–6 điểm</strong> gồm 1 nguồn chỉ dùng để tham khảo.</li>
      </ul>
      <p>Em loại nguồn dưới 5 điểm. Với bài của Dương Tấn Khoa, ảnh Google Scholar ghi năm 2019. Em dùng năm 2018 theo trang lưu chiểu của kỷ yếu UEH.</p>
      <section class="search-log" aria-labelledby="advanced-search">
      <h4 id="advanced-search">Tìm lại năm tài liệu bằng bốn truy vấn nâng cao</h4>
      <p>Hai ảnh Google và Google Scholar ghi lại lần tìm từ khóa ban đầu. Khi hoàn thiện Portfolio, Codex hỗ trợ chạy thêm bốn truy vấn để tìm lại năm tài liệu đã có trong báo cáo. Mỗi ô dưới đây ghi câu truy vấn, lý do chọn bộ lọc và tài liệu đối chiếu.</p>
      <ol class="search-tests"><li>
        <div><strong>01 · Cụm từ chính xác</strong><a href="https://www.google.com/search?q=site%3Amdpi.com%20%22digital%20transformation%22%20%22Vietnamese%20commercial%20banks%22%20-cryptocurrency" target="_blank" rel="noopener noreferrer">Tìm lại trên Google ↗</a></div>
        <code>site:mdpi.com "digital transformation" "Vietnamese commercial banks" -cryptocurrency</code>
        <p>Giới hạn ở MDPI, tìm hai cụm chính xác và loại bớt kết quả về tiền mã hóa.</p><p><a href="https://www.mdpi.com/1911-8074/15/1/21" target="_blank" rel="noopener noreferrer">Do và cộng sự (2022)</a> nghiên cứu hiệu quả hoạt động của 13 ngân hàng.</p>
      </li>
<li>
        <div><strong>02 · Tài liệu toàn văn</strong><a href="https://www.google.com/search?q=site%3Asob.ueh.edu.vn%20filetype%3Apdf%20%22Fintech%22%20%22D%C6%B0%C6%A1ng%20T%E1%BA%A5n%20Khoa%22" target="_blank" rel="noopener noreferrer">Tìm lại trên Google ↗</a></div>
        <code>site:sob.ueh.edu.vn filetype:pdf "Fintech" "Dương Tấn Khoa"</code>
        <p>Dùng tên tác giả và lọc định dạng PDF trên trang Khoa Ngân hàng UEH.</p><p><a href="https://sob.ueh.edu.vn/wp-content/uploads/2018/11/11.-DUONG-TAN-KHOA.pdf" target="_blank" rel="noopener noreferrer">Bài của Dương Tấn Khoa</a> nằm trong kỷ yếu năm 2018.</p>
      </li>
<li>
        <div><strong>03 · Tiêu đề và thời gian</strong><a href="https://www.google.com/search?q=site%3Aejournal.usm.my%20intitle%3ADigitalisation%20%22Bank%20Efficiency%22%20after%3A2023-12-31" target="_blank" rel="noopener noreferrer">Tìm lại trên Google ↗</a></div>
        <code>site:ejournal.usm.my intitle:Digitalisation "Bank Efficiency" after:2023-12-31</code>
        <p>Tìm từ Digitalisation trong tiêu đề và giới hạn thời gian công bố sau năm 2023.</p><p><a href="https://ejournal.usm.my/aamjaf/article/view/aamjaf_vol21-no2-2025_2" target="_blank" rel="noopener noreferrer">Le và cộng sự (2025)</a> dùng dữ liệu đến năm 2019.</p>
      </li>
<li>
        <div><strong>04 · Hai hướng nghiên cứu</strong><a href="https://www.google.com/search?q=site%3Ajelb.hvnh.edu.vn%20%22chuy%E1%BB%83n%20%C4%91%E1%BB%95i%20s%E1%BB%91%22%20(%22r%E1%BB%A7i%20ro%20t%C3%A0i%20ch%C3%ADnh%22%20OR%20%22n%C4%83ng%20l%E1%BB%B1c%20c%E1%BA%A1nh%20tranh%22)" target="_blank" rel="noopener noreferrer">Tìm lại trên Google ↗</a></div>
        <code>site:jelb.hvnh.edu.vn "chuyển đổi số" ("rủi ro tài chính" OR "năng lực cạnh tranh")</code>
        <p>Ghép chủ đề chuyển đổi số với một trong hai hướng nghiên cứu bằng OR.</p><p><a href="https://jelb.hvnh.edu.vn/index.php/jelb/article/view/6664" target="_blank" rel="noopener noreferrer">Bùi và Phạm (2025)</a> xét rủi ro tài chính, còn <a href="https://jelb.hvnh.edu.vn/index.php/jelb/article/view/6418" target="_blank" rel="noopener noreferrer">Nguyễn (2023)</a> xét năng lực cạnh tranh.</p>
      </li></ol>
      <p><strong>Điều em rút ra.</strong> Từ khóa rộng giúp em nhận ra những cách gọi khác nhau của cùng một chủ đề. Khi đã biết tên tác giả, lọc theo trang và định dạng giúp tìm đúng bản toàn văn. Năm đăng bài vẫn có thể cách xa năm thu thập dữ liệu, nên em đọc cả phần phương pháp trước khi so sánh.</p>
      </section>
      <h4>15 nguồn trong báo cáo chuyển đổi số ngân hàng</h4>
      ${comparison(
        ['Nguồn thông tin','Tác giả / Tổ chức','Năm','Xếp hạng','Lý do chọn','Hạn chế'],
        [
          [source('https://doi.org/10.1016/j.joitmc.2024.100260','Số hóa và mức chấp nhận rủi ro'),'Hoque và cộng sự','2024','A · 10/10','So ba cách hồi quy trên 26 ngân hàng.','Tỷ lệ cho vay trên tiền gửi chưa phản ánh lượng tài sản dễ bán.'],
          [source('https://doi.org/10.59276/JELB.2025.06.2931','Chuyển đổi số và rủi ro tài chính'),'Bùi và Phạm','2025','A · 10/10','Tách ba loại rủi ro với 308 quan sát tại 22 ngân hàng.','Tần suất nhắc đến số hóa có thể cao hơn mức triển khai thực tế.'],
          [source('https://doi.org/10.3390/jrfm15010021','Chuyển đổi số và hiệu quả hoạt động'),'Do và cộng sự','2022','A · 9/10','Dùng báo cáo đã kiểm toán của 13 ngân hàng.','Mẫu chỉ gồm các ngân hàng tiên phong.'],
          [source('https://doi.org/10.21315/aamjaf2025.21.2.2','Số hóa và hiệu quả ngân hàng'),'Le và cộng sự','2025','A · 9/10','Kiểm tra quan hệ phi tuyến ở 27 ngân hàng.','Dữ liệu dừng ở 2019, chưa xác định được điểm đổi chiều.'],
          [source('https://doi.org/10.59276/TCKHDT.2023.1.2.2441','Năng lực cạnh tranh của ngân hàng'),'Nguyễn','2023','A · 9/10','So chỉ số ICT và chỉ số Lerner ở 20 ngân hàng.','Quyền định giá chưa cho biết khách hàng có được giảm phí.'],
          [source('https://doi.org/10.63065/ajeb.vn.2026.240.136398','Đầu tư công nghệ và cơ cấu doanh thu'),'Vương và cộng sự','2026','B · 8/10','Bổ sung dữ liệu của 22 ngân hàng đến năm 2024.','Bản tóm tắt thiếu bảng hệ số để đối chiếu.'],
          [source('https://doi.org/10.52111/qnjs.2025.19207','Rủi ro và vai trò của sở hữu nhà nước'),'Trần và Nguyễn','2025','B · 7/10','Xét vai trò điều tiết của sở hữu nhà nước.','Tóm tắt nêu 27 ngân hàng, bảng 3 còn 26 nhóm.'],
          [source('https://doi.org/10.48529/qhvz-2f09','Global Findex Việt Nam 2024'),'World Bank','2025','A · 10/10','Có 1.000 quan sát hợp lệ về thanh toán số.','Số người thanh toán chưa cho biết số giao dịch.'],
          [source('https://www.bis.org/publications/digitalisation-finance','Số hóa tài chính'),'Ủy ban Basel','2024','A · 10/10','Phân tích rủi ro khi phụ thuộc nhà cung cấp công nghệ.','Thiếu ước lượng tổn thất riêng cho Việt Nam.'],
          [source('https://thuvienphapluat.vn/van-ban/tien-te-ngan-hang/Quyet-dinh-810-QD-NHNN-2021-phe-duyet-Ke-hoach-Chuyen-doi-so-nganh-Ngan-hang-den-2025-474917.aspx','Quyết định 810/QĐ-NHNN'),'Ngân hàng Nhà nước Việt Nam','2021','A · 9/10','Xác định chỉ tiêu giao dịch qua kênh số.','Cần số liệu thực hiện để đánh giá kết quả.'],
          [source('https://doi.org/10.1007/978-3-031-71422-1','Ngân hàng hiện đại và số hóa'),'Shpachuk và Trinh','2024','B · 8/10','Khung quản trị trong chương 3 giúp phân loại rủi ro.','Em chỉ đọc được bản xem trước.'],
          [source('https://www.aimspress.com/article/doi/10.3934/DSFE.2021005','Ý định dùng dịch vụ ngân hàng và Fintech'),'Hoang và cộng sự','2021','B · 8/10','Khảo sát thái độ và ý định trên 234 phiếu hợp lệ.','Số nữ và nam cộng thành 235 nên em không dùng tỷ lệ giới tính.'],
          [source('https://thitruongtaichinhtiente.vn/fintech-va-xu-huong-hop-tac-voi-he-thong-ngan-hang-thuong-mai-tai-viet-nam-33443.html','Hợp tác giữa Fintech và ngân hàng'),'Vũ và Lại','2021','B · 7/10','Có ví dụ Vietcombank liên kết với M-Service.','Tỷ lệ 72% tính trên các công ty Fintech năm 2019.'],
          [source('https://sob.ueh.edu.vn/wp-content/uploads/2018/11/11.-DUONG-TAN-KHOA.pdf','Fintech trong lĩnh vực ngân hàng tại Việt Nam'),'Dương Tấn Khoa','2018','B · 7/10','Phân tích rủi ro của từng loại dịch vụ Fintech.','Thiếu dữ liệu về tần suất tổn thất.'],
          [source('https://digital.lib.ueh.edu.vn/handle/UEH/74921','Fintech và các ngân hàng truyền thống'),'Hồ','2025','C · 5/10','Gợi ý hướng tìm hiểu hiệu quả tài chính của 20 ngân hàng.','Em chỉ đọc được hồ sơ và tóm tắt đề án.']
        ]
      )}
      <h4>Có thể suy rộng từ các ngân hàng tiên phong?</h4>
      <p>Do và cộng sự thấy tỷ lệ đầu tư công nghệ cao hơn đi cùng hiệu quả kỹ thuật cao hơn ở 13 ngân hàng tiên phong. Với mẫu 27 ngân hàng, Le và cộng sự lại thấy hiệu quả ban đầu giảm rồi mới tăng khi tỷ lệ chi cho số hóa tăng.</p>
      <p>Cả hai mẫu đều kết thúc năm 2019 nhưng cách chọn ngân hàng và dạng mô hình khác nhau. Em chưa có căn cứ đề xuất một mức chi chung cho toàn ngành.</p>
      <h4>Vì sao 60,9% và 70% chưa thể so trực tiếp?</h4>
      <div class="panel">
        <p><strong>60,9%</strong> là tỷ lệ chưa áp dụng trọng số trong khảo sát năm 2024 của World Bank. Có 609 trong 1.000 người cho biết đã thực hiện hoặc nhận thanh toán số.</p>
        <p><strong>Ít nhất 70%</strong> là mục tiêu năm 2025 của Ngân hàng Nhà nước về tỷ lệ giao dịch của khách hàng qua kênh số. Một bên đếm người, một bên đếm giao dịch, nên em không thể lấy hiệu hai tỷ lệ để tính khoảng cách tới mục tiêu.</p>
      </div>`,
    product:'Bảng 10 mục và hai ảnh tìm kiếm thuộc lần khảo sát ban đầu. Báo cáo Word mở rộng danh sách lên 15 nguồn. Bốn truy vấn bổ sung được ghi riêng để có thể lặp lại phép tìm.',
    analysis:'Hoque và cộng sự đo thanh khoản bằng tỷ lệ cho vay trên tiền gửi, còn Bùi và Phạm xét tỷ trọng tài sản thanh khoản. Một ngân hàng có thể giữ nguyên tỷ lệ đầu tiên trong lúc chuyển tiền mặt sang tài sản khó bán hơn.',
    strength:'Em đối chiếu cách chọn mẫu và thước đo để giải thích vì sao các nghiên cứu có kết quả khác nhau.',
    limit:'Mối liên hệ giữa số hóa và tỷ lệ nợ xấu thấp hơn chưa đủ để kết luận về quan hệ nhân quả.',
    lesson:'Trước khi so hai tỷ lệ, em kiểm tra mẫu số, kỳ quan sát và đơn vị được đếm.',
    integrity:'Em phân biệt nguồn đã đọc toàn văn với những nguồn chỉ có phần tóm tắt. Năm kết quả tra cứu bổ sung đều thuộc danh sách 15 nguồn, nên em không tính chúng lần thứ hai.',
    exhibit:'Tìm kiếm tài liệu học thuật', caption:'So sánh Google, Google Scholar và bảng chọn nguồn.', cover:2, layout:'tall', samples:[1], rows:[1,2]
  },
{
    id:3, color:'purple', icon:'chat',
    short:'Viết prompt hiệu quả',
    preview:'Thử chín cách hỏi AI khi học Kinh tế vi mô, từ tóm tắt bài đọc đến tự chấm bài.',
    title:'Thử nghiệm 9 prompt khi học Kinh tế vi mô',
    chapter:'Tổng quan về trí tuệ nhân tạo', task:'Bài tập 2 · Mục 3.4',
    summary:'Một ban nhạc đã bán hết 15.000 vé. Từ câu hỏi liệu giảm giá còn giúp tăng doanh thu, em thử chín cách hỏi AI để đọc tài liệu, hiểu công thức và tự ôn tập.',
    goals:[
      'Xem bản tóm tắt nào giữ được điều kiện áp dụng của từng quy tắc định giá.',
      'Phân biệt lỗi chọn mẫu số với lỗi lập luận khi tính doanh thu.',
      'Tìm cách ra đề để em có thể tự làm và tự chấm.'
    ],
    tools:['Codex trong ChatGPT','Giáo trình OpenStax'],
    steps:[
      'Ngày 26/12/2026, em chia thử nghiệm thành ba nhóm. Trong mỗi nhóm, em giữ nguyên bài đọc, dữ kiện hoặc chủ đề.',
      'Em viết ba phiên bản cho mỗi tác vụ. Bản cơ bản nêu nhiệm vụ, bản cải tiến quy định đầu ra, bản nâng cao thêm vai trò, ví dụ và yêu cầu kiểm tra.',
      'Em chạy từng prompt trong một phiên riêng, yêu cầu trả lời bằng tiếng Việt trong tối đa 180 từ và lưu phản hồi đầu tiên.',
      'Em đối chiếu năm ý trong bài đọc, tính lại doanh thu và kiểm tra đáp án của từng bộ câu hỏi.'
    ],
    body:`<h4>A · Tóm tắt thế nào để giữ được điều kiện áp dụng?</h4>
      <p>Em viết lại ví dụ bán vé bằng tiếng Việt rồi kiểm tra năm ý gồm ba quy tắc định giá theo loại cầu, giới hạn 15.000 chỗ và chi phí thuê địa điểm lớn hơn.</p>
      ${comparison(['Bản','Yêu cầu','Kết quả đối chiếu'],[
        ['A1 · Cơ bản','Tóm tắt bài đọc.','102 từ, đủ 5/5 ý. Em chọn bản này khi cân nhắc đổi địa điểm.'],
        ['A2 · Cải tiến','Nêu ba ý về giá và doanh thu trong tối đa 65 từ.','53 từ, giữ 3/5 ý. Cả ba ý đều dành cho quy tắc định giá.'],
        ['A3 · Nâng cao','Đóng vai biên tập viên, dành thêm một dòng cho giới hạn thực tế.','46 từ, giữ 4/5 ý. Bản này nêu đủ 15.000 chỗ nhưng bỏ chi phí thuê nơi lớn hơn.']
      ])}
      <p>Em chọn A3 để ôn nhanh. Khi đã bán hết vé, ban nhạc không thể bán thêm bằng cách hạ giá vé ở cùng địa điểm.</p>
      <h4>B · Vì sao hai mức thay đổi 25% không triệt tiêu nhau?</h4>
      <p>Giá vé tăng từ 40.000 lên 50.000 đồng, lượng vé bán ra giảm từ 120 xuống 90. Các yếu tố khác giữ nguyên.</p>
      ${comparison(['Bản','Prompt trước dữ kiện','Phản hồi của Codex'],[
        ['B1 · Cơ bản','Giải thích độ co giãn của cầu theo giá qua ví dụ sau.','Tự chọn phương pháp trung điểm, giải thích dấu âm của E ≈ −1,29 và tính đúng mức giảm doanh thu 300.000 đồng.'],
        ['B2 · Cải tiến','Giải thích cho sinh viên năm nhất. Dùng phương pháp trung điểm, ghi hai tỷ lệ phần trăm, tính độ co giãn theo trị tuyệt đối rồi phân loại cầu và so sánh doanh thu.','Nêu hai mẫu số 45 và 105. Giữ phân số |E| = 9/7 trước khi làm tròn để em kiểm tra từng phép chia.'],
        ['B3 · Nâng cao','Bạn là gia sư vi mô. Tôi nghĩ “giá tăng 25%, lượng giảm 25% nên doanh thu giữ nguyên”. Hãy kiểm tra bằng phép nhân, rồi giải thích bằng hai tỷ lệ trung điểm và |E|. Theo mẫu “sai ở đâu → sửa thế nào”, chỉ rõ vai trò của mẫu số. Kết bằng câu hỏi đổi chiều và đáp án ngắn.','Kiểm tra tích 1,25 × 0,75 = 0,9375. Khi đảo chiều, |E| vẫn bằng 9/7 nhưng doanh thu tăng 6,67% so với mức thấp.']
      ])}
      <div class="panel">
        <p><strong>Em tính lại doanh thu.</strong> Rạp thu 40.000 × 120 = 4.800.000 đồng trước khi tăng giá và 50.000 × 90 = 4.500.000 đồng sau đó. Cùng 300.000 đồng chênh lệch, mức giảm là 6,25% so với 4,8 triệu, còn mức tăng khi đảo chiều là 6,67% so với 4,5 triệu.</p>
        <p><strong>Em kiểm tra độ co giãn.</strong> Theo phương pháp trung điểm, giá tăng 10/45 ≈ 22,22%, lượng giảm 30/105 ≈ 28,57%. Em tính được |E| = (30/105) ÷ (10/45) = 9/7 ≈ 1,29. Cầu co giãn trên khoảng giá này.</p>
      </div>
      <h4>C · Bộ câu hỏi nào giúp em tự chấm?</h4>
      <ul>
        <li><strong>C1</strong> gồm bốn câu nối tiếp về một rạp phim, chưa có đáp án. Em tính lại câu 4 và thấy rạp cần bán ít nhất 800 vé để giữ doanh thu.</li>
        <li><strong>C2</strong> có một câu nhớ, một câu hiểu và hai câu vận dụng. Bốn đáp án nằm cuối đề, chưa giải thích lỗi thường gặp.</li>
        <li><strong>C3</strong> có bốn đáp án kèm bốn lưu ý về lỗi. Ở câu 2, lấy trung điểm cho mức tăng giá 40/100 = 40%, còn lấy giá gốc cho 40/80 = 50%.</li>
      </ul>
      <p>Ở câu 4 của C3, rạp giảm giá vào dịp lễ và doanh thu tăng. Em sửa đáp án “Sai” thành “Chưa đủ dữ kiện để kết luận |E| &gt; 1” vì riêng dịp lễ cũng có thể làm nhiều người muốn đi xem phim hơn.</p>
      <h4>Tài liệu đối chiếu</h4>
      <p>Greenlaw, Shapiro và MacDonald (2022). <em>Principles of Economics 3e</em>. OpenStax, ${source('https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply','mục 5.1')} và ${source('https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing','mục 5.3, bảng 5.3')}.</p>`,
    product:'Bốn hình trong nhật ký ghi lại phản hồi A3, một phần lời giải B3, ba prompt C1–C3 và hai câu kèm đáp án của C3.',
    analysis:'Cả ba bản B đều tính đúng. B2 giúp em dò phép chia, còn B3 chỉ ra bước suy luận sai khi em cho rằng hai mức 25% triệt tiêu nhau.',
    strength:'Em dùng cùng dữ kiện để đối chiếu ba cách hỏi và tự kiểm tra kết quả bằng phép tính.',
    limit:'Mỗi prompt chỉ chạy một lần. Bản nâng cao thay đổi nhiều yếu tố cùng lúc nên em chưa tách được tác dụng của từng yếu tố.',
    lesson:'Khi cần tóm tắt để ra quyết định, em sẽ nêu rõ số liệu và điều kiện bắt buộc phải giữ.',
    integrity:'Em lưu phản hồi đầu tiên của Codex và ghi riêng phần em tự sửa ở câu 4 của C3.',
    exhibit:'Ba phiên bản prompt', caption:'Đối chiếu câu lệnh, lời giải và đáp án tự luyện.', cover:2, samples:[1,3], rows:[1,1,1,1]
  },
  {
    id:4, color:'teal', icon:'users',
    short:'Hợp tác trực tuyến',
    preview:'Theo dõi công việc và cùng nhóm viết báo cáo về thói quen chi tiêu của sinh viên.',
    title:'Ứng dụng công cụ hợp tác trực tuyến trong quản lý dự án nhóm',
    chapter:'Giao tiếp và hợp tác trong môi trường số', task:'Bài tập 3 · Mục 4.4',
    summary:'Từ ngày 09/11 đến 15/11/2026, nhóm em thực hiện dự án khảo sát thói quen chi tiêu và quản lý tài chính cá nhân của sinh viên. Trong bảy ngày đó, em phụ trách nội dung khảo sát và tổng hợp dữ liệu.',
    goals:[
      'Xây dựng bảng hỏi và tổng hợp phản hồi để phân tích thói quen chi tiêu của sinh viên.',
      'Giúp các bạn theo dõi được tiến độ phần việc của em dù cả nhóm có lịch học khác nhau.',
      'Sắp xếp tài liệu để cả nhóm dễ tìm lại số liệu gốc khi viết báo cáo.'
    ],
    tools:['Trello','Google Forms','Google Docs','Google Drive','Discord'],
    steps:[
      'Em chia phần việc của mình thành các thẻ Trello. Trên mỗi thẻ, em đặt hạn, gắn nhãn màu theo mức ưu tiên và lập danh sách các bước cần làm.',
      'Em soạn bảng hỏi trên Google Forms, thu thập phản hồi, làm sạch dữ liệu rồi tổng hợp số liệu thống kê.',
      'Em lưu tài liệu tham khảo, dữ liệu khảo sát và các bản thảo trong thư mục chung trên Google Drive.',
      'Em viết phần phân tích thực trạng và đề xuất giải pháp trên Google Docs. Khi số liệu giữa hai phần chưa khớp, em để lại bình luận ngay tại đoạn cần kiểm tra.',
      'Em cùng các bạn thống nhất bố cục báo cáo qua hai buổi họp thoại trên Discord.'
    ],
    body:`<h4>Nhật ký của em trong tuần khảo sát</h4>
      <p>Bảng này tóm tắt các mốc em ghi trong báo cáo cá nhân từ ngày 09/11 đến 15/11/2026.</p>
      ${comparison(['Thời điểm','Việc diễn ra','Cách em xử lý'],[
        ['09/11','Nhóm thống nhất kế hoạch chung.','Em lập danh sách việc cá nhân trên Trello và theo dõi từng thẻ qua ba cột Cần làm, Đang làm và Hoàn thành.'],
        ['09–10/11','Em làm xong việc trên Google Docs nhưng quên chuyển thẻ, khiến nhóm trưởng tưởng em chậm tiến độ.','Em mở sẵn Trello khi bắt đầu học và dành hai phút cuối ngày để rà lại các thẻ.'],
        ['12/11','Ba người cùng sửa báo cáo. Khi một bạn chèn bảng, bố cục và phông chữ ở phần em đang viết thay đổi.','Em đề xuất chia sẵn đề mục, mỗi người sửa trong phần của mình và giao một người căn chỉnh toàn bài sau cùng.'],
        ['Mỗi tối, 09–15/11','Các bạn có lịch học khác nhau nên một số câu hỏi dễ bị trôi trong cuộc trò chuyện.','Em báo tiến độ ở kênh #bao-cao-tien-do trên Discord. Khi cần phản hồi, em tóm tắt câu hỏi ở đầu tin nhắn và gắn tên người phụ trách.']
      ])}
      <p><strong>Kết quả sau bảy ngày.</strong> Theo phần tự đánh giá trong báo cáo, em đã hoàn thành đúng hạn các việc được giao. Các mốc trong bảng tính từ ngày bắt đầu dự án.</p>
      <h4>Cách em lưu tài liệu để nhóm cùng tra cứu</h4>
      <p>Em chia thư mục chung trên Google Drive thành bốn phần và đánh số để các bạn tìm tài liệu theo mục đích sử dụng.</p>
      <ul>
        <li><code>01_Ke_hoach_du_an</code> lưu kế hoạch của nhóm.</li>
        <li><code>02_Tai_lieu_tham_khao</code> lưu tài liệu dùng để đối chiếu.</li>
        <li><code>03_Du_lieu_khao_sat</code> tập hợp dữ liệu khảo sát.</li>
        <li><code>04_San_pham_hoan_thien</code> lưu sản phẩm cuối cùng.</li>
      </ul>
      <p>Tên tệp gồm hạng mục, người thực hiện và ngày tháng, chẳng hạn <code>Bang_hoi_khao_sat_NhatLinh_1211.docx</code>. Nhờ vậy, khi cần kiểm tra một con số, em có thể tìm lại bảng dữ liệu gốc trong thư mục khảo sát.</p>`,
    product:'Hai hình trong báo cáo minh họa cách chia cột trên Trello và nhóm tệp trên Drive. Một số ngày ở hình Trello nằm ngoài tuần 09–15/11. Tiến độ trong bài dựa trên nhật ký công việc của tuần khảo sát.',
    analysis:'Điều em bỏ sót trong hai ngày đầu là báo cho nhóm biết phần việc đã xong. Các bạn theo dõi tiến độ trên Trello, còn em viết bài trên Google Docs. Chỉ cần quên chuyển thẻ, hai nơi đã cho thấy hai tình trạng khác nhau.',
    strength:'Khi cùng viết trên một tệp Google Docs, em đọc được phần của các bạn để nối mạch phân tích của mình với báo cáo chung.',
    limit:'Khi lịch học lệch nhau, em có lúc phải chờ khá lâu mới nhận được phản hồi trên Discord.',
    lesson:'Em sẽ dành hai phút cuối mỗi buổi làm việc để kiểm tra xem các thẻ Trello đã phản ánh đúng những gì em vừa hoàn thành chưa.',
    integrity:'Khi góp ý, em dùng chế độ đề xuất trên Google Docs để giữ nguyên bản viết của bạn. Với số liệu cần đối chiếu, em gắn tên người phụ trách trong bình luận để cùng kiểm tra.',
    exhibit:'Bảng công việc nhóm', caption:'Hai hình minh họa cách dùng Trello và Google Drive trong dự án khảo sát.', cover:0, layout:'tall', samples:[1], rows:[2]
  },
{
    id:5, color:'orange', icon:'palette',
    short:'Sáng tạo nội dung với AI',
    preview:'Thiết kế infographic giúp sinh viên nhận diện bốn hình thức lừa đảo tài chính.',
    title:'Ứng dụng AI tạo sinh trong sáng tạo nội dung số đa phương tiện',
    chapter:'Sáng tạo nội dung số', task:'Bài tập 2 · Mục 5.4',
    summary:'Em thiết kế một infographic về bốn chiêu trò lừa đảo tài chính trực tuyến nhắm vào sinh viên. Trong mỗi ô, em đặt cách phòng tránh ngay dưới dấu hiệu nhận biết.',
    goals:[
      'Giúp sinh viên từ 18 đến 22 tuổi nhận diện các tình huống lừa đảo liên quan đến tiền và tài khoản cá nhân.',
      'Diễn đạt ngắn gọn cách bảo vệ tài khoản ngân hàng và thông tin định danh điện tử.'
    ],
    tools:['Google Gemini','ChatGPT (GPT-4o)','DALL·E 3','Microsoft Designer','Canva AI'],
    steps:[
      'Em chọn bốn tình huống gồm tin nhắn giả mạo ngân hàng, ứng dụng cho vay lãi cao, tuyển cộng tác viên đòi tiền cọc và cuộc gọi giả danh cập nhật VNeID hoặc sinh trắc học.',
      'Em so sánh gợi ý của Gemini và ChatGPT theo bối cảnh Việt Nam, giọng văn và giới hạn 35 chữ cho mỗi mục.',
      'Em giữ các tình huống quen thuộc với sinh viên Việt Nam do Gemini đề xuất, rồi rút ngắn từng lời cảnh báo dựa vào cách viết của ChatGPT.',
      'Em dùng DALL·E 3 trong Microsoft Designer để tạo hình điện thoại, thẻ ngân hàng và tấm khiên cảnh báo.',
      'Trên Canva, em thử bố cục hai cột với bốn ô đánh số. Mỗi ô đặt lời khuyên ngay sau dấu hiệu nhận biết.',
      'Bản đăng trên Portfolio xếp bốn tình huống theo chiều dọc để đọc trên điện thoại. Codex hỗ trợ đối chiếu nguồn, biên tập lời khuyên và dàn lại hình từ minh họa của bài thực hành.'
    ],
    body:`<h4>Hai cách viết lời cảnh báo</h4>
      ${comparison(['Tiêu chí','Google Gemini','ChatGPT'],[
        ['Bối cảnh','Nêu tin nhắn giả mạo thương hiệu, sinh trắc học ngân hàng và VNeID.','Đề cập cả những hình thức phổ biến ở nhiều nước như thư điện tử giả mạo.'],
        ['Độ dài mỗi mục','Khoảng 35–42 chữ, có mục vượt giới hạn.','Khoảng 30–35 chữ, sát yêu cầu.'],
        ['Giọng văn','Gần gũi với sinh viên, dùng lời nhắc trực tiếp.','Diễn đạt gọn và nhất quán, đôi chỗ hơi cứng.']
      ])}
      <h4>Điều chỉnh hình minh họa</h4>
      <p>Bản đầu có nền tối và chữ trên màn hình bị biến dạng. Em thêm cụm “no text, clean white background” vào câu lệnh. Ở bản sau, hình điện thoại nổi bật trên nền trắng và dễ tách khỏi nền khi dàn trang.</p>
      <h4>Bốn chiêu lừa đảo trực tuyến và cách phòng tránh</h4>
      <p>Ở ô tin nhắn giả mạo, em bỏ đầu số chưa đầy đủ và hướng người đọc tự mở ứng dụng ngân hàng. Ô cuối tách riêng cách tải VNeID và cách cập nhật sinh trắc học ngân hàng.</p>
      <button class="poster" data-show="5:3" aria-label="Phóng to infographic"><img src="bai-5-06.webp?v=12" width="1320" height="2464" loading="lazy" alt="Bốn chiêu lừa đảo trực tuyến và cách phòng tránh dành cho sinh viên"></button>
      <details class="poster-copy"><summary>Đọc nội dung infographic</summary><ol><li><strong>Tin nhắn mạo danh ngân hàng.</strong> Tin báo khóa tài khoản, kèm đường dẫn yêu cầu xác nhận ngay. Không bấm vào liên kết hay gửi mã OTP. Tự mở ứng dụng của ngân hàng để kiểm tra.</li><li><strong>Ứng dụng cho vay nhanh.</strong> Quảng cáo lãi thấp nhưng giấu phí và đòi quyền truy cập danh bạ. Kiểm tra bên cho vay, lãi và tổng phí phải trả. Từ chối cấp quyền đọc danh bạ.</li><li><strong>Việc nhẹ, phải nạp tiền trước.</strong> Người tuyển cộng tác viên hứa trả hoa hồng nếu bạn đặt cọc hoặc ứng tiền mua hàng. Dừng giao dịch. Không nạp thêm tiền để mở khóa nhiệm vụ hay rút tiền.</li><li><strong>Cuộc gọi giục cài ứng dụng.</strong> Người gọi gửi đường dẫn lạ để “cập nhật” VNeID hoặc thông tin sinh trắc học. Chỉ tải VNeID từ App Store hoặc CH Play. Với sinh trắc học ngân hàng, dùng ứng dụng chính thức của ngân hàng hoặc đến quầy.</li></ol></details>
      <div class="source-strip"><strong>Nguồn đối chiếu</strong><ul>
        <li><a href="https://techcombank.com/thong-tin/thong-bao/canh-bao-loi-dung-cap-nhat-sinh-trac-hoc-de-lua-dao" target="_blank" rel="noopener noreferrer">Techcombank</a> · Tin nhắn giả mạo và cập nhật sinh trắc học.</li>
        <li><a href="https://cdcsnd1.bocongan.gov.vn/print/11913/canh-bao-cac-chieu-tro-lua-dao-truc-tuyen-dip-tet-nguyen-dan-2024" target="_blank" rel="noopener noreferrer">Trường Cao đẳng Cảnh sát nhân dân I</a> · Vay nhanh và lời mời nạp tiền nhận hoa hồng.</li>
        <li><a href="https://congan.ninhbinh.gov.vn/canh-giac-voi-thu-doan-gia-danh-can-bo-cong-an-huong-dan-cai-dat-ung-dung-vneid-de-lua-dao-chiem-doat-tai-san" target="_blank" rel="noopener noreferrer">Công an tỉnh Ninh Bình</a> · Cuộc gọi giả danh hướng dẫn cài VNeID.</li>
      </ul></div>`,
    product:'Ba ảnh ghi lại gợi ý của ChatGPT, hình minh họa và bản dàn trang đầu tiên trên Canva. Bản xuất bản dùng cùng hình điện thoại, với bốn lời khuyên đã được đối chiếu nguồn.',
    analysis:'Ở ô tuyển cộng tác viên, chi tiết “chuyển tiền cọc” nối trực tiếp lời hứa “việc nhẹ lương cao” với lời nhắc không chuyển tiền trước để nhận việc.',
    strength:'Em có thể dùng cách viết ngắn của ChatGPT mà vẫn giữ được các chi tiết về VNeID và sinh trắc học từ gợi ý của Gemini.',
    limit:'Công cụ tạo ảnh còn dễ làm sai chữ tiếng Việt có dấu và thêm chi tiết ngoài yêu cầu.',
    lesson:'Em cần kiểm tra từng thuật ngữ và số liên hệ với nguồn chính thức trước khi chia sẻ nội dung tài chính.',
    integrity:'Em ghi rõ vai trò của từng công cụ và tránh đưa số tài khoản, dữ liệu nội bộ hay thông tin cá nhân nhạy cảm vào câu lệnh.',
    exhibit:'Infographic an toàn tài chính', caption:'Bốn tình huống lừa đảo và cách phòng tránh dành cho sinh viên.',
    cover:3, layout:'tall', samples:[0], rows:[2,2]
  },
  {
    id:6, color:'cyan', icon:'shield',
    short:'Sử dụng AI có trách nhiệm',
    preview:'Đọc lại bản nháp của Gemini và xây dựng sáu nguyên tắc dùng AI trong học tập.',
    title:'Sử dụng trí tuệ nhân tạo có trách nhiệm và đạo đức trong học tập và nghiên cứu',
    chapter:'An toàn và liêm chính học thuật trong môi trường số', task:'Bài tập 4 · Mục 6.4',
    summary:'Em dùng Gemini để lập dàn ý và viết nháp về tác động của AI đến cơ hội việc làm của sinh viên mới ra trường tại Việt Nam. Từ việc đọc và sửa bản nháp, em xây dựng sáu nguyên tắc sử dụng AI trong học tập.',
    goals:[
      'Phân biệt việc nhờ AI hỗ trợ với hành vi gian lận học thuật.',
      'Đánh giá phần AI viết, tự biên tập và ghi rõ công cụ đã tham gia vào những bước nào.',
      'Xác định cách bảo vệ dữ liệu, tôn trọng bản quyền và kiểm chứng nguồn khi học cùng AI.'
    ],
    tools:['Google Gemini'],
    steps:[
      'Em chọn chủ đề việc làm của sinh viên mới ra trường tại Việt Nam để thử ba cách nhờ Gemini hỗ trợ.',
      '<strong>Lập dàn ý.</strong> “Hãy đóng vai cố vấn hướng nghiệp đại học, lập dàn ý 3 luận điểm chính cho bài viết 300 chữ về cơ hội và thách thức của AI đối với sinh viên mới ra trường tại Việt Nam.”',
      '<strong>Viết nháp.</strong> “Dựa trên dàn ý trên, hãy viết một đoạn văn khoảng 250-300 chữ văn phong học thuật, súc tích, có tính thực tiễn tại Việt Nam.”',
      '<strong>Rà soát.</strong> “Hãy chỉ ra 2 điểm còn chung chung trong đoạn văn trên và gợi ý cách bổ sung góc nhìn về kỹ năng thích ứng của sinh viên.”',
      'Em giữ bố cục ba phần, viết lại mở bài, bổ sung ví dụ về công việc và chỉnh câu kết để nhấn mạnh vai trò của người học.'
    ],
    body:`<h4>Từ bản nháp đến phần em biên tập</h4>
      <p>Em giữ bố cục ba phần của bản nháp, viết lại phần mở đầu và thêm ví dụ về xử lý dữ liệu, lập trình và lên ý tưởng truyền thông. Khi đối chiếu hai câu kết, em thấy bản sửa nói rõ hơn những kỹ năng sinh viên cần rèn.</p>
      <div class="panel">
        <p><strong>Trích bản nháp của Gemini</strong> “Để không bị đào thải, sinh viên Việt Nam cần chủ động trang bị kỹ năng làm chủ công cụ AI kết hợp với tư duy phản biện, trí tuệ cảm xúc và năng lực tự học suốt đời.”</p>
        <p><strong>Trích bản em biên tập</strong> “Do đó, bên cạnh kiến thức chuyên môn, sinh viên Việt Nam cần rèn luyện tư duy phản biện, năng lực kiểm chứng thông tin và kỹ năng giao tiếp thấu cảm để khẳng định giá trị bản thân.”</p>
      </div>
      <h4>Khi nào cần khai báo việc dùng AI?</h4>
<p>Theo <a href="https://ulis.vnu.edu.vn/infographic-co-gi-moi-trong-quy-dinh-ve-hoat-dong-nckh-dmstkn-cua-sinh-vien/" target="_blank" rel="noopener noreferrer">bản giới thiệu của Trường Đại học Ngoại ngữ, ĐHQGHN</a>, Quyết định 1752/QĐ-ĐHNN ngày 30/9/2026 áp dụng cho hoạt động nghiên cứu, đổi mới sáng tạo và khởi nghiệp của sinh viên trường này. <a href="https://ulis.vnu.edu.vn/files/uploads/2026/10/3-410x1024.png" target="_blank" rel="noopener noreferrer">Điều 4</a> yêu cầu nêu rõ công cụ AI, mục đích và phạm vi sử dụng.</p>
<p><a href="https://ueb.edu.vn/Tin-Tuc/UEB/tap-huan-ve-nghien-cuu-khoa-hoc-ung-dung-ai-va-huong-dan-su-dung-phan-mem-nghien-cuu-khoa-hoc/47117" target="_blank" rel="noopener noreferrer">Buổi tập huấn giảng viên tại Trường Đại học Kinh tế</a> ngày 23/9/2026 nhấn mạnh việc đối chiếu thông tin với tài liệu gốc và ghi lại cách dùng AI.</p>
<p>Trong bài về việc làm, em ghi lại cả ba bước nhờ Gemini hỗ trợ. Một nhận xét như “cơ hội thực tập giảm” cần số liệu tuyển dụng qua các năm. Em không dùng lời của chatbot làm bằng chứng cho nhận xét ấy.</p>
      <h4>Ranh giới khi nhờ AI hỗ trợ</h4>
      ${comparison(['Khía cạnh','Cách em dùng AI','Điều cần tránh'],[
        ['Hỗ trợ và gian lận','Hỏi về khái niệm khó hoặc nhờ soát lỗi trong bài em tự viết.','Sao chép lời giải hoặc bài luận do AI viết để nộp.'],
        ['Sở hữu trí tuệ và trích dẫn','Khai báo công cụ, tìm và dẫn công trình gốc.','Dùng nguồn do AI bịa ra hoặc tải lên tài liệu có bản quyền khi chưa được phép.'],
        ['Tư duy và kỹ năng','Đặt câu hỏi ngược lại và đối chiếu câu trả lời với nhiều nguồn.','Để AI làm thay các bước đọc, phân tích và viết bài.']
      ])}
      <h4>Sáu nguyên tắc cá nhân</h4>
      <ol class="principles">
        <li><strong>Con người làm trung tâm</strong> Em dùng AI để gợi ý và hỗ trợ kỹ thuật, tự suy nghĩ và viết bài.</li>
        <li><strong>Kiểm chứng đa nguồn</strong> Em đối chiếu số liệu, sự kiện và trích dẫn với giáo trình và bài báo khoa học.</li>
        <li><strong>Minh bạch tuyệt đối</strong> Em ghi tên công cụ, mục đích sử dụng và lưu lại các câu lệnh.</li>
        <li><strong>Bảo mật dữ liệu và bản quyền</strong> Em không đưa dữ liệu nhạy cảm, nghiên cứu chưa công bố hay tài liệu có bản quyền của trường lên AI công cộng.</li>
        <li><strong>Tư duy phản biện và liêm chính</strong> Em chất vấn câu trả lời để nhận ra thiên kiến và trình bày góc nhìn của mình.</li>
        <li><strong>Học tập suốt đời cùng công nghệ</strong> Em rèn cách đặt câu hỏi cho AI, đồng thời trau dồi đạo đức nghề nghiệp và sự thấu cảm.</li>
      </ol>`,
    product:'Ba ảnh ghi lại dàn ý, bản nháp và góp ý của Gemini về kỹ năng thích ứng.',
    analysis:'Nếu chỉ nêu nghề dễ bị thay thế, bài viết có thể bỏ qua những công việc mà AI chỉ hỗ trợ một phần. Em tách việc xử lý dữ liệu khỏi việc kiểm tra, giải thích và chịu trách nhiệm về kết luận.',
    strength:'Dàn ý ba phần giúp em trình bày cả cơ hội, thách thức và cách sinh viên thích ứng.',
    limit:'Bản nháp khái quát nhiều ngành nhưng thiếu dữ liệu tuyển dụng tại Việt Nam.',
    lesson:'Em cần hỏi lại những lời khuyên chung chung và gắn từng kỹ năng với công việc mà sinh viên có thể làm.',
    integrity:'Trong báo cáo, em khai báo việc dùng Google Gemini để lập dàn ý và tạo bản nháp, đồng thời trình bày riêng phần em biên tập.',
    exhibit:'Ba bước làm việc với Gemini', caption:'Từ dàn ý đến góp ý cho bài viết về sinh viên mới ra trường.',
    cover:0, layout:'tall', samples:[1,2], rows:[3]
  }
];

// Tám kỹ năng, mức tự đánh giá và ví dụ ứng dụng.
// Mỗi năng lực chỉ có một mức tự đánh giá dùng chung cho bảng và biểu đồ.
const skillLevels = ['Cần hướng dẫn', 'Cơ bản', 'Khá', 'Thành thạo'];
const skills = [
  {
    name:'Quản lý tệp và dữ liệu số', axis:'Quản lý tệp', level:'Thành thạo', icon:'folder', color:'blue',
    description:'Tạo thư mục, đổi tên và di chuyển tệp.', use:'Kiểm tra vị trí tệp trong thư mục TaiLieu.',
    project:1, evidence:'Em tạo thư mục TaiLieu trên iCloud Drive, chuyển tệp GhiChuQuanTrong vào đó rồi kiểm tra cách khôi phục tệp đã xoá.'
  },
  {
    name:'Tìm kiếm học thuật', axis:'Tìm kiếm học thuật', level:'Thành thạo', icon:'search', color:'pink',
    description:'Tra cứu bằng từ khóa tiếng Việt và tiếng Anh.', use:'Tìm lại bài báo về chuyển đổi số ngân hàng.',
    project:2, evidence:'Em tìm chủ đề Fintech trên Google và Google Scholar rồi tra “bank efficiency” và “Vietnam” trên IDEAS/RePEc.'
  },
  {
    name:'Đánh giá độ tin cậy', axis:'Đánh giá nguồn', level:'Thành thạo', icon:'book', color:'purple',
    description:'Đọc mẫu nghiên cứu, phương pháp và giới hạn.', use:'Đối chiếu các cách đo hiệu quả ngân hàng.',
    project:2, evidence:'Khi hai nghiên cứu cho kết quả khác nhau, em đối chiếu mẫu 13 và 27 ngân hàng trước khi diễn giải kết luận.'
  },
  {
    name:'Viết prompt hiệu quả', axis:'Viết prompt', level:'Thành thạo', icon:'chat', color:'cyan',
    description:'Giữ nguyên dữ kiện, thay yêu cầu và đối chiếu lời giải.', use:'Tạo câu hỏi tự luyện có đáp án tách riêng.',
    project:3, evidence:'Em yêu cầu AI kiểm tra giả thuyết hai mức 25% triệt tiêu nhau, rồi tự tính lại và thấy doanh thu giảm 6,25%.'
  },
  {
    name:'Làm việc nhóm trực tuyến', axis:'Làm việc nhóm', level:'Khá', icon:'users', color:'teal',
    description:'Giao việc, nhắc hạn và phản hồi ngay trên tài liệu.', use:'Ghi tiến độ viết báo cáo vào thẻ Trello.',
    project:4, evidence:'Trong dự án khảo sát chi tiêu, em dành hai phút cuối ngày cập nhật thẻ Trello và dùng bình luận trên Google Docs để nhắc đúng người.'
  },
  {
    name:'Sáng tạo nội dung số với AI', axis:'Sáng tạo nội dung', level:'Khá', icon:'palette', color:'orange',
    description:'Chọn ý, tạo hình và tự biên tập theo đối tượng đọc.', use:'Dàn trang infographic về bốn tình huống lừa đảo.',
    project:5, evidence:'Em chọn tình huống giả mạo ngân hàng từ gợi ý của AI và đặt lời khuyên ngay dưới từng dấu hiệu trong infographic.'
  },
  {
    name:'Sử dụng AI có trách nhiệm', axis:'AI có trách nhiệm', level:'Khá', icon:'shield', color:'blue',
    description:'Bảo vệ dữ liệu, kiểm chứng và khai báo công cụ.', use:'Nhận ra những đoạn còn chung chung trong bản nháp.',
    project:6, evidence:'Em nhận ra bản nháp của Gemini còn thiếu ví dụ về doanh nghiệp Việt Nam. Em giữ dàn ý, viết lại phần mở đầu và bổ sung ví dụ.'
  },
  {
    name:'Tự đánh giá và cải thiện', axis:'Tự đánh giá', level:'Thành thạo', icon:'target', color:'pink',
    description:'So bản đầu với bản sửa và giải thích lựa chọn.', use:'Ghi lại điều kiện bị bỏ sót để sửa câu hỏi lần sau.',
    project:3, evidence:'Khi so sánh các phiên bản câu lệnh, em phát hiện bản tóm tắt A2 bỏ sót giới hạn 15.000 chỗ, còn bản A3 giữ được con số này.'
  }
];

// Ảnh và chú thích theo từng bài.
const media = [
  [
    ["01.webp","Mở ứng dụng Tệp, kiểm tra danh sách gần đây.",1737,2500],
    ["02.webp","Tạo thư mục ThucHanh_Mai Nhật Linh trên iCloud Drive.",1737,805],
    ["03.webp","Tạo một văn bản trống trên iPad.",1737,2500],
    ["04.webp","Đổi tên tệp thành GhiChuQuanTrong.",1737,805],
    ["05.webp","Tạo thư mục con TaiLieu bên cạnh tệp GhiChuQuanTrong.",1737,805],
    ["06.webp","Mở trình đơn để sao chép hoặc di chuyển tệp.",1737,1630],
    ["07.webp","Kiểm tra tệp GhiChuQuanTrong trong thư mục TaiLieu.",1737,805],
    ["08.webp","Thư mục TaiLieu trống sau khi chuyển tệp vào thùng rác.",1737,2500],
    ["09.webp","Xem hai lựa chọn xóa ngay hoặc khôi phục trong mục Đã xóa gần đây.",1737,1100]
  ],
  [
    ["01.webp","Bảng đánh giá ban đầu về độ tin cậy của 10 nguồn liên quan đến chuyển đổi số ngân hàng.",828,447],
    ["02.webp","Tìm “fintech trong ngân hàng” trên Google, từ phần tổng quan AI tới bản PDF của Khoa Ngân hàng, UEH.",828,1792],
    ["03.webp","Tìm “Fintech ngân hàng Việt Nam” trên Google Scholar để so sánh tác giả, năm và nơi công bố.",829,1792]
  ],
  [
    ["01.webp","Phản hồi A3 của Codex giữ lại giới hạn 15.000 vé.",1800,364],
    ["02.webp","Phản hồi B3 giải thích vì sao hai mức thay đổi 25% vẫn khiến doanh thu giảm 6,25%.",1800,418],
    ["03.webp","Ba phiên bản prompt C1, C2 và C3 để tạo đề ôn tập môn Kinh tế vi mô.",1800,582],
    ["04.webp","Trích câu 2 và câu 4 kèm đáp án của Codex cho yêu cầu C3.",1800,530]
  ],
  [
    ["01.webp","Hình minh họa bảng Trello với ba cột Cần làm, Đang làm và Hoàn thành.",896,1200],
    ["03.webp","Hình minh họa cách sắp xếp tài liệu khảo sát trên Google Drive.",896,1200]
  ],
  [
    ["01.webp","Gợi ý của ChatGPT cho phần cảnh báo tin nhắn giả mạo ngân hàng.",828,1792],
    ["04.webp","Hình minh họa đã tinh chỉnh với điện thoại, thẻ ngân hàng và khiên bảo vệ.",1240,1268],
    ["05.webp","Bản thử hai cột trên Canva trước khi chỉnh lời cảnh báo và chuyển sang bố cục dọc.",828,1792],
    ["06.webp","Bốn chiêu lừa đảo trực tuyến và cách phòng tránh. Bản dành cho sinh viên, có ghi nguồn ở cuối ảnh.",1320,2464]
  ],
  [
    ["01.webp","Dàn ý do Gemini gợi ý cho chủ đề AI và cơ hội việc làm của sinh viên mới tốt nghiệp.",828,1792],
    ["02.webp","Câu lệnh yêu cầu viết bản nháp từ dàn ý và một phần phản hồi của Gemini.",828,1792],
    ["03.webp","Yêu cầu Gemini tìm hai điểm chung chung và góp ý về kỹ năng thích ứng.",828,1792]
  ]
];
