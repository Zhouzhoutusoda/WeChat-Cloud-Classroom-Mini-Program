// 获取App实例
const app = getApp();
Page({
  data: {
    // 用于存储课程详情数据
    courseDetail: {},
    // 处理后的课程简介（白色文字）
    processedCourseDetail: '',
    formattedDuration: '',
    // 状态栏高度（像素）
    statusBarHeight: 20,
    // 是否已收藏
    isFavorited: false
  },
  onLoad(options) {
    // 获取系统信息，设置状态栏高度
    this.setNavBarHeight();
    this.loadCourseDetail(options);
  },
  
  onShow() {
    // 每次显示页面时检查收藏状态
    this.checkFavoriteStatus();
  },
  
  // 设置导航栏高度
  setNavBarHeight() {
    const systemInfo = wx.getSystemInfoSync();
    const statusBarHeight = systemInfo.statusBarHeight || 20;
    
    this.setData({
      statusBarHeight: statusBarHeight
    });
  },
  
  // 返回上一页
  goBack() {
    wx.navigateBack({
      delta: 1
    });
  },
  
  // 处理HTML内容，将所有颜色改为白色
  processHtmlContent(html) {
    if (!html) return '';
    
    // 替换所有 color 样式为白色
    let processed = html
      // 替换 color: xxx 样式
      .replace(/color\s*:\s*[^;\"\']+/gi, 'color: #FFFFFF')
      // 替换 color="xxx" 属性
      .replace(/color\s*=\s*[\"'][^\"']+[\"']/gi, 'color="#FFFFFF"')
      // 给没有颜色的文本添加白色
      .replace(/<p(?![^>]*style)/gi, '<p style="color:#FFFFFF"')
      .replace(/<span(?![^>]*style)/gi, '<span style="color:#FFFFFF"')
      .replace(/<div(?![^>]*style)/gi, '<div style="color:#FFFFFF"');
    
    return processed;
  },
  
  loadCourseDetail(options){
    // 从查询参数中获取课程ID
    const courseId = options.courseId;
    // 如果有传递详情数据，则解析并赋值
    if (options.detailData) {
      const detail = JSON.parse(decodeURIComponent(options.detailData));
      this.setData({
        courseDetail: detail,
        processedCourseDetail: this.processHtmlContent(detail.courseDetail)
      }, () => {
        console.log('courseDetail:', this.data.courseDetail);
        this.setData({
          formattedDuration: this.formatDuration(this.data.courseDetail.duration)
        });
        // 检查收藏状态
        this.checkFavoriteStatus();
      });
    } else {
      // 如果没有传递详情数据，则从服务器获取
      this.getCourseDetail(courseId);
    }
  },
  
  getCourseDetail(courseId) {
    wx.request({
      url: `${app.globalData.url}/pc/course/detail/${courseId}`,
      method: 'GET',
      success: (res) => {
        if (res.statusCode === 200 && res.data) {
          const detail = res.data.data || res.data;
          this.setData({
            courseDetail: detail,
            processedCourseDetail: this.processHtmlContent(detail.courseDetail),
            formattedDuration: this.formatDuration(detail.duration)
          }, () => {
            // 检查收藏状态
            this.checkFavoriteStatus();
          });
        } else {
          wx.showToast({
            title: '获取课程详情失败',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
      }
    });
  },
  
  formatDuration(duration) {
    if (typeof duration !== 'number') {
      console.error('Duration is not a number:', duration);
      return '时长未知';
    }
    const hours = Math.floor(duration / 3600); // 计算小时数
    const minutes = Math.floor((duration % 3600) / 60); // 计算剩余分钟数
    let formatted = '';
    if (hours > 0) {
      formatted += `${hours}小时`;
    }
    formatted += `${minutes}分钟`; // 总是显示分钟数
    console.log('Formatted duration:', formatted);
    return formatted;
  },
  
  // 检查收藏状态
  checkFavoriteStatus() {
    const courseDetail = this.data.courseDetail;
    if (!courseDetail || !courseDetail.courseId) return;
    
    try {
      const favorites = wx.getStorageSync('favorites') || [];
      const isFavorited = favorites.some(item => item.courseId === courseDetail.courseId);
      this.setData({ isFavorited });
    } catch (e) {
      console.error('检查收藏状态失败', e);
    }
  },
  
  // 切换收藏状态
  toggleFavorite() {
    const courseDetail = this.data.courseDetail;
    if (!courseDetail || !courseDetail.courseId) {
      wx.showToast({
        title: '课程信息加载中',
        icon: 'none'
      });
      return;
    }
    
    try {
      let favorites = wx.getStorageSync('favorites') || [];
      const courseId = courseDetail.courseId;
      const index = favorites.findIndex(item => item.courseId === courseId);
      
      if (index > -1) {
        // 已收藏，取消收藏
        favorites.splice(index, 1);
        this.setData({ isFavorited: false });
        wx.showToast({
          title: '已取消收藏',
          icon: 'success'
        });
      } else {
        // 未收藏，添加收藏
        const now = new Date();
        const addTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        
        const favoriteItem = {
          courseId: courseDetail.courseId,
          courseTitle: courseDetail.courseTitle,
          bannerFileUrl: courseDetail.bannerFileUrl,
          isFree: courseDetail.isFree,
          isDiscount: courseDetail.isDiscount,
          learningNum: courseDetail.participationsCount || courseDetail.learningNum || 0,
          addTime: addTime
        };
        
        favorites.unshift(favoriteItem); // 新收藏的放在最前面
        this.setData({ isFavorited: true });
        wx.showToast({
          title: '收藏成功',
          icon: 'success'
        });
      }
      
      wx.setStorageSync('favorites', favorites);
    } catch (e) {
      console.error('收藏操作失败', e);
      wx.showToast({
        title: '操作失败',
        icon: 'none'
      });
    }
  },
  
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    const courseDetail = this.data.courseDetail;
    return {
      title: courseDetail.courseTitle || '在线云课堂 - 精品课程推荐',
      path: `/pages/courseDetail/courseDetail?courseId=${courseDetail.courseId}`,
      imageUrl: courseDetail.bannerFileUrl || ''
    };
  }
});
