<template>
  <v-sheet color="#f2f7ff" height="100%">
    <v-container class="fill-height">
      <v-row align="center" justify="center">
        <v-col xl="4" lg="6" sm="10" cols="12">
          <v-card flat class="cardContainer px-13 py-16">
            <v-container fluid class="pa-0">
              <v-row align="center" justify="center">
                <v-col cols="12">
                  <v-card-text class="formTitle d-flex font-weight-bold px-0" v-if="appName">
                    <span class="light-blue--text text--darken-4">{{ appName }}</span>
                  </v-card-text>
                  <v-card-text class="formTitle d-flex font-weight-bold px-0" v-else>
                    <span class="light-blue--text text--darken-4">G-</span>
                    <span class="light-blue--text text--darken-1">ERP</span>
                  </v-card-text>
                </v-col>
                <v-col cols="12">
                  <v-form lazy-validation ref="logInForm" v-model="formIsValid">
                    <v-text-field outlined single-line validate-on-blur class="rounded-0" label="Username" :rules="inputRule" v-model="userName" @keypress.enter="checkLogIn"></v-text-field>
                    <v-text-field outlined single-line validate-on-blur class="rounded-0" label="Password" :rules="inputRule" :type="showPassword ? 'text' : 'password'" :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'" @click:append="showPassword = !showPassword" v-model="password" @keypress.enter="checkLogIn"></v-text-field>
                  </v-form>
                  <v-btn block depressed tile color="btnGradient" class="white--text font-weight-bold" height="62" :disabled="isProcessing" :loading="isProcessing" @click="checkLogIn">Log In</v-btn>
                </v-col>
              </v-row>
            </v-container>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<script>
export default {
  layout: 'login',

  head() {
    return {
      link: [
        { href: 'https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900', rel: "stylesheet" }
      ]
    }
  },

  asyncData({ env }) {
    return {
      appName: env.APP_NAME
    }
  },

  data: () => ({
    formIsValid: undefined,
    userName: '',
    password: '',
    showPassword: false,
    inputRule: [
      v => !!v || 'Please fill in this field!'
    ],
    isProcessing: false
  }),

  created() {
    if(this.$store.getters["auth/user"]) {
      this.$router.push('/')
    }
  },

  methods: {
    async checkLogIn() {
      if(this.$refs.logInForm.validate()) {
        this.formIsValid = true
        try {
          this.isProcessing = true
          const res = await this.$axios.$post("user/login", { user_id:this.userName, password: this.password })
          if(res.data) {
            this.showNotification('success', 'Log In Successfully!', '')
            await this.$store.dispatch("auth/saveToken", { token: res.data.token })
            await this.$store.dispatch("auth/saveUserInfo")
            if (this.$store.getters["auth/user"]) {
              this.$store.dispatch("lang/saveLanguage", { language: this.$store.getters["auth/user"].USER_LANGUAGE })
              await this.$store.dispatch('lang/getLanguages')
              await this.$store.dispatch('lang/getLangMappingList')
              await this.$store.dispatch("auth/getMenuList")
              await this.$store.dispatch("auth/getFavMenu")
              await this.$store.dispatch("auth/getCwCommonParam")
              this.isProcessing = false
              this.$router.push('/')           
            }
          } else {
            this.isProcessing = false
            this.showNotification('danger', 'Log In Failed!', res.message)
          }
        } catch (e) {
          this.isProcessing = false
          this.showNotification('danger', 'Error Occurs!', e.message)
        }
      } else {
        this.formIsValid = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}
.cardContainer {
  height: auto;
  background-color: #fff;
  border-radius: 28px;
  box-shadow: 8px 8px 43px rgb(0 0 0 / 15%) !important;
  box-sizing: border-box;
  // padding: 68px 53px 80px;
}
.formTitle {
  font-family: "Gmarket Sans";
  font-size: 35px;
  text-shadow: 8px 8px 43px rgb(0 0 0 / 15%);
}

</style>
