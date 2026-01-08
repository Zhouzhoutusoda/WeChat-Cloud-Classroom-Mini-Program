// pages/favorites/favorites.js
const app = getApp();

Page({
  data: {
    favoritesList: [],
    statusBarHeight: 20,
    navBarHeight: 44,
    loading: true
  },

  onLoad() {
    this.setNavBarHeight();
  },

  onShow() {
    // 每次显示页面时重新加载收藏列表
    this.loadFavorites();
  },

  // 设置导航栏高度
  setNavBarHeight() {
    try {
      const systemInfo = wx.getSystemInfoSync();
      const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
      
      const statusBarHeight = systemInfo.statusBarHeight || 20;
      const navBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
      
      this.setData({
        statusBarHeight: statusBarHeight,
        navBarHeight: navBarHeight
      });
    } catch (e) {
      console.error('获取系统信息失败', e);
    }
  },

  // 加载收藏列表
  loadFavorites() {
    try {
      const favorites = wx.getStorageSync('favorites') || [];
      this.setData({
        favoritesList: favorites,
        loading: false
      });
    } catch (e) {
      console.error('读取收藏列表失败', e);
      this.setData({
        favoritesList: [],
        loading: false
      });
    }
  },

  // 返回上一页
  goBack() {
    wx.navigateBack({
      delta: 1
    });
  },

  // 跳转到课程详情
  goToDetail(event) {
    const courseId = event.currentTarget.dataset.courseId;
    const url = app.globalData.url;
    
    wx.request({
      url: `${url}/pc/course/detail/${courseId}`,
      method: 'GET',
      success: (res) => {
        if (res.data.code == 0) {
          let courseDetail = res.data.data;
          wx.navigateTo({
            url: `/pages/courseDetail/courseDetail?courseId=${courseId}&detailData=${encodeURIComponent(JSON.stringify(courseDetail))}`
          });
        } else {
          wx.showToast({
            title: '获取课程详情失败',
            icon: 'none'
          });
        }
      },
      fail: () => {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
      }
    });
  },

  // 取消收藏
  removeFavorite(event) {
    const courseId = event.currentTarget.dataset.courseId;
    const courseTitle = event.currentTarget.dataset.courseTitle;
    
    wx.showModal({
      title: '提示',
      content: `确定取消收藏"${courseTitle}"吗？`,
      success: (res) => {
        if (res.confirm) {
          try {
            let favorites = wx.getStorageSync('favorites') || [];
            favorites = favorites.filter(item => item.courseId !== courseId);
            wx.setStorageSync('favorites', favorites);
            
            this.setData({
              favoritesList: favorites
            });
            
            wx.showToast({
              title: '已取消收藏',
              icon: 'success'
            });
          } catch (e) {
            wx.showToast({
              title: '操作失败',
              icon: 'none'
            });
          }
        }
      }
    });
  },

  // 清空所有收藏
  clearAllFavorites() {
    if (this.data.favoritesList.length === 0) {
      wx.showToast({
        title: '暂无收藏内容',
        icon: 'none'
      });
      return;
    }
    
    wx.showModal({
      title: '提示',
      content: '确定清空所有收藏吗？',
      success: (res) => {
        if (res.confirm) {
          try {
            wx.setStorageSync('favorites', []);
            this.setData({
              favoritesList: []
            });
            wx.showToast({
              title: '已清空收藏',
              icon: 'success'
            });
          } catch (e) {
            wx.showToast({
              title: '操作失败',
              icon: 'none'
            });
          }
        }
      }
    });
  },

  onShareAppMessage() {
    return {
      title: '我的收藏 - 在线云课堂',
      path: '/pages/favorites/favorites'
    };
  }
});

