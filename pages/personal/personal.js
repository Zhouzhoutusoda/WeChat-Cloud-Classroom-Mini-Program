// pages/personal/personal.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    user: {},
    login: {  
      show: false,  
      username: '',
      avatarUrl: ''
    },
    favoritesCount: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.checkLoginStatus();
  },

  /**
   * 生命周期函数--监听页面显示
   * 每次显示页面时检查登录状态，以便在登录后返回时更新界面
   */
  onShow() {
    this.checkLoginStatus();
    this.getFavoritesCount();
  },

  // 获取收藏数量
  getFavoritesCount() {
    try {
      const favorites = wx.getStorageSync('favorites') || [];
      this.setData({
        favoritesCount: favorites.length
      });
    } catch (e) {
      console.error('获取收藏数量失败', e);
    }
  },

  // 检查登录状态（不自动跳转）
  checkLoginStatus() {
    wx.getStorage({
      key: 'user',
      success: (res) => {
        var user = JSON.parse(res.data);
        this.setData({
          user: user,
          login: {
            username: user.nickname,
            avatarUrl: user.avatarUrl,
            show: true
          }
        });
      },
      fail: () => {
        // 未登录时，保持在当前页面，不跳转
        this.setData({
          user: {},
          login: {
            show: false,
            username: '',
            avatarUrl: ''
          }
        });
      }
    });
  },

  // 点击头像事件
  onAvatarTap() {
    if (this.data.login.show) {
      // 已登录，不做任何操作，或者可以预览头像
      // 可根据需求调整
    } else {
      // 未登录，跳转到登录页面
      wx.navigateTo({
        url: '/pages/login/login'
      });
    }
  },

  // 退出登录
  handleLogout() {
    let that = this;
    wx.showModal({
      title: '提示',
      content: '确定退出登录吗？',
      success(res) {
        if (res.confirm) {
          wx.removeStorage({
            key: 'user',
          });
          // 退出后刷新当前页面状态
          that.setData({
            user: {},
            login: {
              show: false,
              username: '',
              avatarUrl: ''
            }
          });
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          });
        }
      }
    });
  },

  // 跳转到基本信息
  basicClick: function() {
    // 检查是否已登录
    if (!this.data.login.show) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }
    wx.navigateTo({
      url: '/pages/my/information/information'
    });
  },

  // 跳转到我的收藏
  goToFavorites() {
    wx.navigateTo({
      url: '/pages/favorites/favorites'
    });
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})