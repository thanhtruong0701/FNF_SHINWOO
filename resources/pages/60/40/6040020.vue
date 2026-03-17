<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-1">
                <v-row dense align="center" justify="space-between">
                  <!-- Company -->
                  <v-col lg="4" md="4" sm="6" cols="12">
                    <v-select cache-items clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany()"></v-select>
                  </v-col>
                  <v-col cols="2">
                    <v-select
                      dense
                      hide-details
                      :rules="validationRule.require"
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('biz_place')"
                      :items="bizPlaceList"
                      v-model="lstBizPlace"
                    ></v-select>
                  </v-col>  
                  <!-- Year -->
                  <v-col lg="2" md="2" sm="3" cols="8">
                    <date-control type="years" @returnValue="selectedYear = $event"></date-control>
                  </v-col>
                  <v-spacer></v-spacer>
                  <!-- Buttons -->
                  <v-col lg="4" md="4" sm="3" cols="4" class="text-right">
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing || monthlyClosingList.length === 0" @click="save">
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>

        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-if="monthlyClosingList.length">
              <v-container fluid >
                <v-row dense>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('jan') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].JAN"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('feb') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].FEB"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('mar') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].MAR"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('apr') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].APR"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('may') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].MAY"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('jun') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].JUN"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('jul') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].JUL"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('aug') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].AUG"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('sep') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].SEP"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('oct') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].OCT"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('nov') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].NOV"></v-checkbox>
                    </v-sheet>
                  </v-col>
                  <v-col lg="2" md="3" sm="4" cols="12">
                    <v-sheet color="#99ccff" class="pa-2 d-flex align-center justify-space-between">
                      <span class="">{{ $t('dec') }}</span>
                      <v-checkbox dense hide-details color="#000" class="mt-0 pt-0" true-value="Y" false-value="N" v-model="monthlyClosingList[0].DEC"></v-checkbox>
                    </v-sheet>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
            <v-alert type="warning" v-else>{{ $t("no_data") }}</v-alert>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    DateControl: () => import("@/components/control/DateControl")
  },

  data: () => ({
    companyList: [],
    selectedCompany: null,
    selectedYear: '',
    monthlyClosingList: [],
    bizPlaceList:[],
    lstBizPlace:""
  }),

  created() {
    this.getListCodes().then(() => {
      this.search()
    })
  },

  computed: {
    user() { return this.$store.getters["auth/user"] }
  },

  watch: {
    selectedYear(val) {
      if (val && this.companyList.length) {
        this.search()
      }
    }
  },

  methods: {
    async getListCodes() {
      const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [this.user.PK] };
      this.companyList = await this._dsoCall(dso_company_list, 'select', false); 
      this.selectedCompany = this.companyList[0].PK;
      const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V3',
                        para: [this.selectedCompany, this.user.PK]
                          }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
      if(this.bizPlaceList.length > 0)
      {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
    async onChangeCompany()
    {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V3',
                        para: [this.selectedCompany, this.user.PK]
                          }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if(this.bizPlaceList.length > 0)
      {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
    async search() {
      const dso = { type: 'list', selpro: "AC_PRO_6040020_MONTH_CLOSE", para: [!this.selectedCompany ? '' : this.selectedCompany, this.selectedYear, this.lstBizPlace] }
      const result = await this._dsoCall(dso, 'select', false)
      if (result.length > 0) {
        this.monthlyClosingList = result
      } else {
        this.monthlyClosingList = []
      }
    },

    save() {
      if (this.monthlyClosingList.length) {
        this.isProcessing = true
        const params = [!this.selectedCompany ? '' : this.selectedCompany, this.selectedYear, this.monthlyClosingList[0].JAN, this.monthlyClosingList[0].FEB, this.monthlyClosingList[0].MAR, this.monthlyClosingList[0].APR, this.monthlyClosingList[0].MAY, this.monthlyClosingList[0].JUN, this.monthlyClosingList[0].JUL, this.monthlyClosingList[0].AUG, this.monthlyClosingList[0].SEP, this.monthlyClosingList[0].OCT, this.monthlyClosingList[0].NOV, this.monthlyClosingList[0].DEC, this.lstBizPlace]
        this.$axios.$post("dso/callproc", { proc: "AC_UPD_6040020_MONTH_CLOSE", para: params })
          .then((res) => {
            if (res.data) {
              if (res.data[0].ERRCODE) {
                this.showNotification("danger", this.$t(res.data[0].ERRCODE), "")
              } else {
                this.showNotification("success", this.$t("update_success"), "")
                this.search()
              }
            } else {
              this.showNotification("danger", this.$t("update_failed"), res.message)
            }
          })
          .catch((e) => {
            this.showNotification("danger", this.$t("error_occurs", e.message))
          })
          .finally(() => {
            this.isProcessing = false
          })
      }
    }
  }
}
</script>
