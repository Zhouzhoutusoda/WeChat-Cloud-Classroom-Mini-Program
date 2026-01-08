var appData = getApp();
Page({
  data: {
    url: appData.globalData.url,
    strloginUser: '',      // 登录用户名
    strloginpassword: '',  // 用户密码
    islogin: 1,
  },

  onLoad() {
     
  },

  zhuce() {
    this.setData({
      islogin: 3
    });
  },

  register() {
    wx.navigateTo({
      url: '/pages/zhuce/signup',
    });
  },

  denglu() {
    this.setData({
      islogin: 1
    });
  },

  // 登录（示例模式：无论输入什么都可以登录成功）
  login() {
    const { strloginUser, strloginpassword } = this.data;

    // 简单校验：确保用户输入了账号和密码
    if (!strloginUser.trim()) {
      wx.showToast({
        title: '请输入账号',
        icon: 'none'
      });
      return;
    }

    if (!strloginpassword.trim()) {
      wx.showToast({
        title: '请输入密码',
        icon: 'none'
      });
      return;
    }

    // 示例模式：直接模拟登录成功
    wx.showLoading({
      title: '登录中...',
    });

    // 模拟网络延迟
    setTimeout(() => {
      wx.hideLoading();

      // 创建模拟用户信息
      const mockUserInfo = {
        id: Date.now(),
        loginName: strloginUser,
        nickname: strloginUser,
        avatarUrl: '/assets/wode.png',
        mobile: '',
        sex: '0',
        createTime: new Date().toISOString()
      };

      // 保存用户信息到本地存储
      wx.setStorage({
        key: 'user',
        data: JSON.stringify(mockUserInfo)
      });

      wx.showToast({
        title: '登录成功',
        icon: 'success'
      });

      // 跳转到个人中心页面
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/personal/personal',
        });
      }, 1000);
    }, 800);
  },

  // 微信手机号快捷登录
  getPhoneNumber(e) {
    console.log('getPhoneNumber:', e);

    if (e.detail.errMsg === 'getPhoneNumber:ok') {
      // 用户同意授权
      wx.showLoading({
        title: '登录中...',
      });

      // 获取到加密数据（实际项目中需要发送到后端解密）
      const { code, encryptedData, iv } = e.detail;
      console.log('手机号授权信息:', { code, encryptedData, iv });

      // 示例模式：直接模拟登录成功
      setTimeout(() => {
        wx.hideLoading();

        // 创建模拟用户信息
        const mockUserInfo = {
          id: Date.now(),
          loginName: '微信用户',
          nickname: '微信用户',
          avatarUrl: '/assets/wode.png',
          mobile: '138****8888',  // 模拟手机号
          sex: '0',
          createTime: new Date().toISOString()
        };

        // 保存用户信息到本地存储
        wx.setStorage({
          key: 'user',
          data: JSON.stringify(mockUserInfo)
        });

        wx.showToast({
          title: '登录成功',
          icon: 'success'
        });

        // 跳转到个人中心页面
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/personal/personal',
          });
        }, 1000);
      }, 800);

    } else {
      // 用户拒绝授权
      wx.showToast({
        title: '您已取消授权',
        icon: 'none'
      });
    }
  },

  password1(e) {
    this.setData({
      strloginpassword: e.detail.value
    });
  },

  inputiphone1(e) {
    this.setData({
      strloginUser: e.detail.value
    });
  }
})


