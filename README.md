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
npm install ,
npx expo start

## Tự kiểm thử (Expo Go trên Android)
- Thêm ghi chú: ĐÃ THỬ
- Mở đúng chi tiết từng ghi chú: ĐÃ THỬ
- Sửa ghi chú: ĐÃ THỬ
- Lưu khi để trống hiện cảnh báo: ĐÃ THỬ
- Quay lại danh sách: ĐÃ THỬ

## Ghi chú thực hành với PLAI
- Em đã hỏi: Em bấm vào một ghi chú thì làm sao app biết mở đúng cái đó?
- Em đã xử lý: Em hiểu mỗi ghi chú có id riêng. Khi bấm, app lưu id vào selectedId rồi dùng find để tìm đúng ghi chú đó
