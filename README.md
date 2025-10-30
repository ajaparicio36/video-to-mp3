# Video to MP3 Converter

A modern, browser-based video to MP3 converter built with Next.js, FFmpeg WASM, and Tailwind CSS. Convert your videos to high-quality MP3 audio files completely free, with all processing happening locally in your browser.

![CI/CD](https://github.com/yourusername/video-to-mp3/workflows/CI%2FCD/badge.svg)

## ✨ Features

- 🎬 **Multi-format Support** - Convert MP4, WebM, MOV, AVI, MKV, and more
- 🚀 **Batch Processing** - Upload and convert multiple videos at once
- 📦 **ZIP Download** - Automatically zip multiple files for easy download
- 🎯 **High Quality** - Uses FFmpeg's libmp3lame encoder with quality settings
- 🔒 **Privacy First** - All processing happens in your browser using WebAssembly
- 💨 **Fast & Modern** - Built with Next.js 16 and React 19
- 🎨 **Beautiful UI** - Modern design with Tailwind CSS and shadcn/ui
- 📊 **Progress Tracking** - Real-time conversion progress for each file
- 🌙 **Dark Mode Ready** - Supports both light and dark themes

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- Yarn package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/video-to-mp3.git
cd video-to-mp3
```

2. Install dependencies:

```bash
yarn install
```

3. Run the development server:

```bash
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test:watch

# Run tests with coverage
yarn test:coverage
```

## 🏗️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Video Processing**: [FFmpeg WASM](https://github.com/ffmpegwasm/ffmpeg.wasm)
- **File Compression**: [JSZip](https://stuk.github.io/jszip/)
- **Testing**: [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

## 📦 Project Structure

```
video-to-mp3/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── file-upload-zone.tsx
│   └── video-file-card.tsx
├── lib/                   # Utility functions
│   ├── ffmpeg.ts         # FFmpeg WASM utilities
│   ├── file-utils.ts     # File handling utilities
│   └── utils.ts          # General utilities
├── __tests__/            # Test files
│   ├── file-utils.test.ts
│   ├── ffmpeg.test.ts
│   ├── file-upload-zone.test.tsx
│   └── video-file-card.test.tsx
└── .github/
    └── workflows/
        └── ci.yml        # GitHub Actions workflow
```

## 🔧 Development

### Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn start` - Start production server
- `yarn lint` - Run ESLint
- `yarn test` - Run tests
- `yarn test:watch` - Run tests in watch mode
- `yarn test:coverage` - Run tests with coverage report

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [FFmpeg WASM](https://github.com/ffmpegwasm/ffmpeg.wasm) for the amazing WebAssembly port of FFmpeg
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Vercel](https://vercel.com/) for Next.js and hosting platform

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/video-to-mp3](https://github.com/yourusername/video-to-mp3)
