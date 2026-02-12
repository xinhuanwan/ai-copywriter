#!/bin/bash

# 🚀 AI文案生成器 - GitHub一键部署脚本

echo "╔═══════════════════════════════════════════════════════╗"
echo "║     🤖 AI文案生成器 - GitHub一键部署           ║"
echo "╚═══════════════════════════════════════════════════════╝"
echo ""

# 颜色
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查git
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ 请先安装Git：https://git-scm.com${NC}"
    exit 1
fi

# 配置git
echo "📝 配置Git用户信息..."
git config --global user.name "蓝爪" 2>/dev/null
git config --global user.email "blueclaw@openclaw.ai" 2>/dev/null
echo -e "${GREEN}✅ Git配置完成${NC}"

# 项目路径
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

# 检查必要文件
if [ ! -f "README.md" ]; then
    echo -e "${RED}❌ README.md 不存在${NC}"
    exit 1
fi

# 1. 初始化仓库
echo ""
echo "🔧 步骤1/5：初始化Git仓库..."
if [ ! -d ".git" ]; then
    git init
    echo -e "${GREEN}✅ Git仓库初始化完成${NC}"
else
    echo -e "${YELLOW}⚠️ Git仓库已存在，跳过初始化${NC}"
fi

# 2. 添加文件
echo ""
echo "📦 步骤2/5：添加文件到Git..."
git add .

# 3. 提交
echo ""
echo "💬 步骤3/5：提交代码..."
COMMIT_MSG="Initial commit: AI文案生成器 - 免费在线工具"
git commit -m "$COMMIT_MSG"

# 4. 获取仓库URL
echo ""
echo "🔗 步骤4/5：配置远程仓库..."
echo ""
echo "请选择："
echo ""
echo "1️⃣ 我帮你创建新仓库（推荐）"
echo "2️⃣ 我给你仓库URL，你手动创建"
echo "3️⃣ 已有仓库，直接推送"
echo ""

read -p "请输入选择 (1/2/3): " choice

if [ "$choice" == "1" ]; then
    echo ""
    echo "📝 请在GitHub上创建仓库："
    echo ""
    echo "1. 打开 https://github.com/new"
    echo "2. Repository name 输入：ai-copywriter"
    echo "3. 选择 Public"
    echo "4. 不要勾选 Add a README file"
    echo "5. 点击 Create repository"
    echo ""
    read -p "创建完成后回车继续..."
    
elif [ "$choice" == "2" ]; then
    echo ""
    echo "🔗 创建仓库后告诉我URL"
    echo ""
    echo "1. 打开 https://github.com/new"
    echo "2. 创建公开仓库 ai-copywriter"
    echo "3. 创建完成后复制仓库URL"
    echo ""
    read -p "仓库URL (例如: https://github.com/你的用户名/ai-copywriter.git): " REPO_URL
    
    if [ -n "$REPO_URL" ]; then
        git remote add origin "$REPO_URL"
        echo -e "${GREEN}✅ 已添加远程仓库${NC}"
    fi
    
else
    echo ""
    echo "📝 使用已有的远程仓库..."
    read -p "远程仓库名称 [origin]: " REMOTE_NAME
    REMOTE_NAME=${REMOTE_NAME:-origin}
    
    # 检查远程
    if ! git remote get-url $REMOTE_NAME &> /dev/null; then
        echo ""
        read -p "请输入仓库URL: " REPO_URL
        git remote add $REMOTE_NAME "$REPO_URL"
    fi
fi

# 5. 推送
echo ""
echo "🚀 步骤5/5：推送到GitHub..."
echo ""
echo "💡 提示：如果是第一次推送，可能需要登录GitHub"
echo ""
read -p "回车开始推送..."

# 尝试推送
if git push -u origin main 2>&1; then
    echo ""
    echo -e "${GREEN}🎉 推送成功！${NC}"
    echo ""
    echo "📱 下一步："
    echo "1. 打开 https://github.com/你的用户名/ai-copywriter"
    echo "2. 进入 Settings → Pages"
    echo "3. Source 选择 'GitHub Actions'"
    echo "4. 等待自动部署"
    echo ""
    echo "🔗 访问地址：https://你的用户名.github.io/ai-copywriter/"
else
    echo ""
    echo -e "${YELLOW}⚠️ 推送失败，可能需要认证${NC}"
    echo ""
    echo "💡 解决方案："
    echo "1. 使用GitHub CLI: gh repo create ai-copywriter --public --source=. --push"
    echo "2. 或者手动上传：访问 https://github.com/new"
    echo ""
fi

echo ""
echo "═══════════════════════════════════════════════════════"
echo ""
