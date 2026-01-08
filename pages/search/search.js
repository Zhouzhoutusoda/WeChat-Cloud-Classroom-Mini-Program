// pages/search/search.js
var appData = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    url: appData.globalData.url,
    searchResultList: [],
    searchValue: '',
    isFocused: false,
    hasSearched: false,
    statusBarHeight: 20,
    navBarHeight: 44,
    menuButtonInfo: null
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setNavBarHeight();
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
        navBarHeight: navBarHeight,
        menuButtonInfo: menuButtonInfo
      });
    } catch (e) {
      console.error('获取系统信息失败', e);
      this.setData({
        statusBarHeight: 20,
        navBarHeight: 44
      });
    }
  },

  // 返回上一页
  goBack() {
    wx.navigateBack({
      delta: 1
    });
  },

  // 输入框获取焦点
  onFocus() {
    this.setData({
      isFocused: true
    });
  },

  // 输入框失去焦点
  onBlur() {
    this.setData({
      isFocused: false
    });
  },

  // 清空搜索
  clearSearch() {
    this.setData({
      searchValue: '',
      searchResultList: [],
      hasSearched: false
    });
  },

  // 快捷搜索
  quickSearch(event) {
    const keyword = event.currentTarget.dataset.keyword;
    this.setData({
      searchValue: keyword
    });
    this.doSearch(keyword);
  },

  // 执行搜索
  doSearch(keyword) {
    if (!keyword || keyword.trim() === '') {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none'
      });
      return;
    }

    this.setData({
      hasSearched: true
    });

    wx.request({
      url: this.data.url + '/pc/course/search/keyword?pageNum=1&pageSize=10&keyword=' + keyword,
      method: 'get',
      success: (res) => {
        if (res.data.code == 0) {
          if (res.data.total > 0) {
            this.setData({
              searchResultList: res.data.courseList
            });
          } else {
            this.setData({
              searchResultList: []
            });
          }
        } else {
          wx.showToast({
            title: '请求失败',
            icon: 'error'
          });
        }
      }
    });
  },

  // 搜索确认
  valueData(event) {
    console.log(event);
    const keyword = event.detail.value;
    this.setData({
      searchValue: keyword
    });
    this.doSearch(keyword);
  },

  // 跳转到课程详情
  goToDetail(event) {
    var courseId = event.currentTarget.dataset.courseId;
    wx.request({
      url: `${this.data.url}/pc/course/detail/${courseId}`,
      method: "GET",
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
      fail: (err) => {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
      }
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
