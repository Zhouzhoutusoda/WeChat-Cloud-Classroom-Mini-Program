// pages/courseList/courseList.js
var appData = getApp();

Page({
  data: {
    url: appData.globalData.url,
    type: '',           // 课程类型: free, discount, boutique
    title: '',          // 页面标题
    courseList: [],     // 课程列表
    pageNum: 1,         // 当前页码
    pageSize: 10,       // 每页数量
    hasMore: true,      // 是否有更多数据
    loading: false,     // 是否正在加载
    statusBarHeight: 20,
    navBarHeight: 44
  },

  onLoad(options) {
    this.setNavBarHeight();
    
    // 获取传递的参数
    const type = options.type || 'free';
    const title = options.title || '课程列表';
    
    this.setData({
      type: type,
      title: title
    });
    
    // 加载课程列表
    this.loadCourseList();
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
      this.setData({
        statusBarHeight: 20,
        navBarHeight: 44
      });
    }
  },

  // 加载课程列表
  loadCourseList() {
    if (this.data.loading || !this.data.hasMore) return;
    
    this.setData({ loading: true });
    
    wx.request({
      url: `${this.data.url}/weChat/applet/course/list/type`,
      method: 'POST',
      header: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      data: {
        type: this.data.type,
        pageNum: this.data.pageNum,
        pageSize: this.data.pageSize
      },
      success: (res) => {
        if (res.data.code == 0) {
          const newList = res.data.rows || [];
          const hasMore = newList.length === this.data.pageSize;
          
          this.setData({
            courseList: [...this.data.courseList, ...newList],
            pageNum: this.data.pageNum + 1,
            hasMore: hasMore,
            loading: false
          });
        } else {
          wx.showToast({
            title: '获取课程失败',
            icon: 'none'
          });
          this.setData({ loading: false });
        }
      },
      fail: () => {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
        this.setData({ loading: false });
      }
    });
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
    
    wx.request({
      url: `${this.data.url}/pc/course/detail/${courseId}`,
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

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      courseList: [],
      pageNum: 1,
      hasMore: true
    });
    this.loadCourseList();
    wx.stopPullDownRefresh();
  },

  // 上拉加载更多
  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadCourseList();
    }
  },

  onShareAppMessage() {
    return {
      title: this.data.title,
      path: `/pages/courseList/courseList?type=${this.data.type}&title=${this.data.title}`
    };
  }
});

