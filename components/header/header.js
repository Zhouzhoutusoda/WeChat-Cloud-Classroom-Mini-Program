// components/header/header.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    title: {
      type: String,
      value: ''
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    statusBarHeight: 20,
    navBarHeight: 88
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      // 获取系统信息
      const systemInfo = wx.getSystemInfoSync();
      const statusBarHeight = systemInfo.statusBarHeight || 20;
      
      // 获取胶囊按钮位置信息
      let menuButtonInfo = { top: 0, height: 32 };
      try {
        menuButtonInfo = wx.getMenuButtonBoundingClientRect();
      } catch (e) {
        console.log('获取胶囊按钮信息失败');
      }
      
      // 计算导航栏高度 = 状态栏高度 + 导航栏内容高度
      // 导航栏内容高度 = 胶囊按钮高度 + 上下间距
      const navBarContentHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
      const navBarHeight = statusBarHeight + navBarContentHeight;
      
      this.setData({
        statusBarHeight: statusBarHeight,
        navBarHeight: navBarHeight
      });
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {

  }
})
