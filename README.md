# FlowState Air

**FlowState Air** is a desktop application designed to maximize cognitive performance by monitoring indoor air quality (CO2) and outdoor pollution (PM2.5). It uses physics-based estimation to alert you when to ventilate your workspace, preventing "Brain Fog" and maintaining your Flow State.

## 🚀 Features

*   **Real-time Monitoring:** Tracks estimated Indoor CO2 and Outdoor AQI.
*   **Brain Score:** A calculated metric (0-100%) representing your cognitive capacity.
*   **Pro Shield:** Integrations with Slack, Discord, and Microsoft Teams to automate your status when you need a break.
*   **Cognitive History:** Track your performance over time with 24H and 7D reports.
*   **AI Setup Audit:** Analyze your workspace for productivity improvements.

## 📚 User Guide

For detailed instructions on how to use the app and configure integrations, please read the [User Guide](src-tauri/USER_GUIDE.md).

## 🛠️ Development

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18+)
*   [Rust](https://www.rust-lang.org/tools/install) (v1.70+)

### Installation

```bash
# Install dependencies
npm install
```

### Run in Development Mode

```bash
# Starts the React frontend and Tauri backend
npm run tauri dev
```

## 📦 Build for Production

To create a standalone application (DMG for Mac, EXE for Windows, etc.):

```bash
npm run tauri build
```

The output binary will be located in `src-tauri/target/release/bundle/`.

## 🔑 Configuration

Create a `.env` file in the root directory to add your optional OpenAQ API Key:

```
VITE_OPENAQ_API_KEY=your_api_key_here
```

## License

MIT
