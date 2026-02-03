# Finance Master Dashboard

Dự án Dashboard quản lý tài chính kết nối với Google Sheets thông qua Apps Script.

## Cài đặt & Chạy thử

1.  Cài đặt thư viện:
    ```bash
    npm install
    ```
2.  Chạy dự án:
    ```bash
    npm run dev
    ```

## Hướng dẫn đẩy code lên GitHub

Để đưa code này lên GitHub của bạn, hãy mở Terminal (tại thư mục dự án) và chạy lần lượt các lệnh sau:

### 1. Khởi tạo Git (nếu chưa làm)
```bash
git init
```

### 2. Kết nối với kho chứa (Repository) trên GitHub
*Lưu ý: Bạn cần tạo một repository trống trên GitHub trước, sau đó copy đường link của nó thay vào `<URL_REPO_CUA_BAN>` bên dưới.*

```bash
git remote add origin <URL_REPO_CUA_BAN>
# Ví dụ: git remote add origin https://github.com/username/finance-dashboard.git
```

### 3. Lưu thay đổi và đẩy lên
```bash
git add .
git commit -m "Initial commit: Hoan thien giao dien Dashboard"
git branch -M main
git push -u origin main
```

Sau khi chạy lệnh cuối cùng, code của bạn sẽ xuất hiện trên GitHub.
