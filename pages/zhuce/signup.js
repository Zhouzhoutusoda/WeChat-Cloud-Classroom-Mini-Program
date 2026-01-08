var appData = getApp();
Page({
  data: {
    url: appData.globalData.url,
    mobile: '',      // 手机号
    code: '',        // 短信验证码
    loginName: '',   // 账号
    password: '',    // 密码
    nickname: '',    // 昵称
    sex: '0',        // 性别，默认为男
    remark: '',      // 备注
    sendText: '发送验证码', 
    isSending: false,  
  },

  // 监听手机号输入
  onInputMobile(e) {
    this.setData({
      mobile: e.detail.value
    });
  },

  // 监听验证码输入
  onInputCode(e) {
    this.setData({
      code: e.detail.value
    });
  },

  // 监听账号输入
  onInputLoginName(e) {
    this.setData({
      loginName: e.detail.value
    });
  },

  // 监听密码输入
  onInputPassword(e) {
    this.setData({
      password: e.detail.value
    });
  },

  // 监听昵称输入
  onInputNickname(e) {
    this.setData({
      nickname: e.detail.value
    });
  },

  // 监听备注输入
  onInputRemark(e) {
    this.setData({
      remark: e.detail.value
    });
  },

  // 监听性别选择
  onInputSex(e) {
    this.setData({
      sex: e.detail.value
    });
  },

  // 发送验证码请求
  sendCode() {
    const { mobile } = this.data;

    // 校验手机号是否为空
    if (!mobile) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }

    // 校验手机号格式
    const phoneReg = /^1[3-9]\d{9}$/;  // 简单的手机号格式验证
    if (!phoneReg.test(mobile)) {
      wx.showToast({
        title: '手机号格式错误',
        icon: 'none'
      });
      return;
    }

    // 设置发送状态，防止重复点击
    this.setData({
      isSending: true,
      sendText: '发送中...'
    });

    // 发送验证码
    wx.request({
      url: `${this.data.url}/pcUser/register/send/code/${mobile}`,  
      method: 'GET',
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 0) {
          wx.showToast({
            title: '验证码已发送',
            icon: 'success'
          });
          this.setData({
            sendText: '已发送',
            isSending: false
          });
        } else {
          wx.showToast({
            title: res.data.msg || '发送失败',
            icon: 'none'
          });
          this.setData({
            sendText: '发送验证码',
            isSending: false
          });
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '请求失败，请稍后再试',
          icon: 'none'
        });
        this.setData({
          sendText: '发送验证码',
          isSending: false
        });
      }
    });
  },

  // 注册用户
  registerUser() {
    const { loginName, code, mobile, password, nickname, sex, remark } = this.data;

    // 校验必填项是否为空
    if (!loginName || !code || !mobile || !password || !nickname) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      });
      return;
    }

    // 发起注册请求
    wx.request({
      url: `${this.data.url}/pcUser/register`,  
      method: 'POST',
      header: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      data: {
        loginName: loginName,
        code: code,
        mobile: mobile,
        password: password,
        nickname: nickname,
        sex: sex,
        remark: remark
      },
      success: (res) => {
        console.log(res);
        if (res.statusCode === 200 && res.data.code === 0) {
          wx.showToast({
            title: '注册成功',
            icon: 'success'
          });
          wx.navigateTo({
            url: '/pages/login/login' 
          });
        } else {
          wx.showToast({
            title: res.data.msg || '注册失败',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '请求失败，请稍后再试',
          icon: 'none'
        });
      }
    });
  },
  back(){
    wx.navigateBack({
      delta: 0
    })
  }
});