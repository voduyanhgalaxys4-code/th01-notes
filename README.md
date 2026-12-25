# TH01 - Ứng dụng ghi chú đa màn hình
Ứng dụng xem, thêm và sửa ghi chú trên điện thoại.

## Chức năng
- Danh sách, chi tiết, thêm/sửa ghi chú
- Kiểm tra không cho lưu khi để trống
- Component dùng lại: NoteCard
- Chưa làm: xóa, tìm kiếm, lưu dữ liệu sau khi tắt app

## Công nghệ
React Native, Expo SDK 58, JavaScript

## Cách chạy
npm install

npx expo start

## Tự kiểm thử (Expo Go trên Android)
- Thêm ghi chú: PASS
- Mở đúng chi tiết từng ghi chú: PASS
- Sửa ghi chú: PASS
- Lưu khi để trống hiện cảnh báo: PASS
- Quay lại danh sách: PASS

## Ghi chú quá trình học với PLAI
- Vấn đề em đã hỏi: cách kiểm tra luồng dữ liệu khi nhấn ghi chú để mở đúng màn hình chi tiết
- Gợi ý em nhận được: kiểm tra id của từng ghi chú, dữ liệu truyền sang màn hình chi tiết và nội dung sau khi sửa
- Cách em tự xử lý: em tạo hai ghi chú, mở từng cái và sửa thử một cái; app hiện đúng nội dung nên không sửa code
