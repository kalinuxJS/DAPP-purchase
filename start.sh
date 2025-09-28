#!/bin/bash

echo "🚀 启动NFT Marketplace DApp..."

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 请先安装Node.js (https://nodejs.org/)"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 请先安装npm"
    exit 1
fi

echo "📦 安装依赖..."
npm install

echo "🔧 创建环境配置文件..."
if [ ! -f .env.local ]; then
    cp env.example .env.local
    echo "✅ 已创建 .env.local 文件，请编辑其中的合约地址"
fi

echo "🏗️ 构建项目..."
npm run build

echo "🚀 启动开发服务器..."
npm run dev
