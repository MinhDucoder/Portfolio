# Nguyen Minh Duc - Backend Developer Portfolio

Website Portfolio cá nhân chuyên nghiệp được xây dựng bằng React, TypeScript và tích hợp Google Gemini AI để tương tác với nhà tuyển dụng.

## 🚀 Tính năng nổi bật

*   **AI Chatbot**: Tích hợp Google Gemini để trả lời câu hỏi về kỹ năng và kinh nghiệm của ứng viên.
*   **Modern UI**: Giao diện Dark mode hiện đại với Tailwind CSS.
*   **Responsive**: Tối ưu hiển thị trên mọi thiết bị (Mobile, Tablet, Desktop).
*   **Interactive**: Hiệu ứng mượt mà, UX tốt.

## 🛠️ Công nghệ sử dụng

*   **Frontend**: React 19, TypeScript
*   **Styling**: Tailwind CSS, Lucide React (Icons)
*   **AI Integration**: Google GenAI SDK (`@google/genai`)
*   **Build Tool**: Vite / Webpack (tùy thuộc vào môi trường chạy)

## ⚙️ Hướng dẫn cài đặt & Chạy

Để chạy dự án này trên máy local, bạn cần thực hiện các bước sau:

### 1. Clone dự án

```bash
git clone https://github.com/MinhDucoder/portfolio.git
cd portfolio
```

### 2. Cài đặt thư viện

Đảm bảo bạn đã cài đặt Node.js. Chạy lệnh sau để tải các packages cần thiết:

```bash
npm install
```

### 3. Cấu hình Environment Variable

Tạo file `.env` ở thư mục gốc của dự án và thêm API Key của Google Gemini:

```env
API_KEY=your_gemini_api_key_here
```

*Lưu ý: Bạn có thể lấy API Key miễn phí tại [Google AI Studio](https://aistudio.google.com/).*

### 4. Chạy ứng dụng

Chạy lệnh sau để khởi động server development:

```bash
npm run dev
# hoặc
npm start
```

Truy cập trình duyệt tại địa chỉ: `http://localhost:3000` (hoặc cổng được hiển thị trên terminal).

## 📂 Cấu trúc thư mục

*   `components/`: Chứa các React Components (Hero, Navbar, Skills, Projects...).
*   `services/`: Chứa logic gọi API Gemini (`geminiService.ts`).
*   `types.ts`: Định nghĩa các kiểu dữ liệu TypeScript.
*   `App.tsx`: Component chính ghép nối các phần.
*   `index.html`: File HTML chính.

## 🔒 Lưu ý về bảo mật

Dự án này sử dụng API Key trực tiếp ở phía client (trong file `services/geminiService.ts`) để demo (thông qua `process.env.API_KEY`). Trong môi trường Production thực tế, bạn nên gọi API thông qua một Backend Proxy server để bảo vệ API Key.# Portfolio
