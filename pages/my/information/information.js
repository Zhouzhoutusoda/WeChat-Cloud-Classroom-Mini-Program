// pages/my/information/information.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    username: "",
    userId: "",
    phone: "",
    statusBarHeight: 20,
    navBarHeight: 44
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setNavBarHeight();
    this.loadUserInfo();
  },

  // 设置导航栏高度
  setNavBarHeight() {
    try {
      const systemInfo = wx.getSystemInfoSync();
      const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
      
      // 状态栏高度
      const statusBarHeight = systemInfo.statusBarHeight || 20;
      
      // 导航栏高度 = 胶囊按钮高度 + 上下间距
      const navBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
      
      this.setData({
        statusBarHeight: statusBarHeight,
        navBarHeight: navBarHeight
      });
    } catch (e) {
      console.error('获取系统信息失败', e);
      this.setData({
        statusBarHeight: 20,
        navBarHeight: 44
      });
    }
  },

  // 加载用户信息
  loadUserInfo() {
    wx.getStorage({
      key: 'user',
      success: (res) => {
        console.log(res);
        var user = JSON.parse(res.data);
        this.setData({
          username: user.nickname,
          userId: user.userId,
          phone: user.mobile
        });
      }
    });
  },

  back() {
    wx.navigateBack({
      delta: 1,
    });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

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