<template>
  <v-container fluid class="px-0 pt-0" >
    <v-row align="center" justify="center" >
        <v-col cols="12" align="center">
            <v-card width="1200">
                <v-card-title class="primary-gradient white--text py-1">
                    <v-spacer></v-spacer>
                    <span>{{ $t('salary_report') }}</span>
                    <v-spacer></v-spacer>
                </v-card-title>
                <v-row >
                    <v-col cols="12" lg="2">{{ $t('location') }}</v-col>
                    <v-divider  vertical  ></v-divider>
                    <v-col cols="12" lg="9" align="left">
                        <v-row no-gutters>
                            <v-col cols="12" lg="3" class=" py-1">
                                <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged" :disabled="isInProcessing"></HROrg>
                            </v-col>
                            <!-- <v-col cols="12" lg="3" class="pl-2 py-1">
                                <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList" v-model="selectedWg" :disabled="isInProcessing"> </BaseSelect>
                            </v-col> -->
                            <v-col cols="12" lg="3" class="pl-2 py-1">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" :disabled="isInProcessing"> </BaseSelect>
                            </v-col>
                            <v-col cols="12" lg="6" class="pl-2 py-1">
                                <v-row no-gutters>
                                    <BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly  style="width: 80%!important"></BaseInput>
                                    <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  :disabled="isInProcessing" />
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>

                <v-divider ></v-divider>

                <v-row >
                    <v-col cols="12" lg="2">{{ $t('salary_period') }}</v-col>
                    <v-divider  vertical  ></v-divider>
                    <v-col cols="12" lg="9" align="left">
                        <v-row no-gutters>
                            <v-col cols="12" lg="3" class="py-1">
                                <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_mon')"  class="px-0" :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="9" class="pl-2 py-1">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('period')" :lstData="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </BaseSelect>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>

                <v-divider ></v-divider>

                <v-row >
                    <v-col cols="12" lg="2">{{ $t('report_list') }}</v-col>
                    <v-divider  vertical  ></v-divider>
                    <v-col cols="12" lg="9" align="left">
                      <v-row no-gutters>
                        <v-col cols="12" lg="9" > 
                          <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report1" v-model="selectedReport" :disabled="isInProcessing"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="3" class="pl-2 ">
                          <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstType" v-model="selectedType" :disabled="isInProcessing"> </BaseSelect>
                        </v-col>
                      </v-row>
                    </v-col>
                </v-row>

                <v-divider ></v-divider>


                <v-row align="center">
                    <v-col cols="12" lg="2"> </v-col>
                    <v-divider  vertical  ></v-divider>
                    <v-row >
                      <v-col cols="12" lg="2">
                        <v-row no-gutters>
                          <BaseButton btn_type="default" icon_type="excel" :btn_text="$t('make_report')" @onclick="onProcessConfirm('MAKE_REPORT', onPrint)" v-bind:disabled.sync="isDisabled"/>
                        </v-row>
                      </v-col>
                      <v-col cols="12" lg="4">
                        <span class="red--text">{{ salaryStatus }}</span>
                      </v-col>
                      <v-col cols="12" lg="2">
                        <v-progress-linear  color="red darken-2"  indeterminate  rounded height="15" v-if="!isNotProcessing" ></v-progress-linear>
                      </v-col>
                    </v-row>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
  </v-container>  
</template> 




<script >

import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import HROrg from '@/components/part/10/controls/hr_organization.vue';


export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'employee-dialog': EmployeeDialog,
        HROrg
    },

    data: () => ({
        selectedCompany: null,
        isDisabled: true,
        isNotProcessing: true,
        isInProcessing: false,
        firstLoad: false,
        PAYMENT_YN: false,
        PAYMENT_DT: null,
        PAYMENT_TIMES: null,
        selectedType: null,

        orgList: [],
        selectedOrg: null,

        selectedEmp: '',
        selectedEmpPK: null,

        statusList: [],
        selectedStatus: 'A',

        salPeriodList: [],
        salPeriodListCommonCode: [],
        selectedPeriod: '',

        allowance_include: '',

        selectedMonth: null,
        selectedFromDate: '',
        selectedToDate: "",

        monthInfo: {},
        paramsMonthInfo: [],

        nationList:[],
        wgList:[],
        selectedWg: null,
        selectedNation:null,

        salaryStatus: "",
        reportjs: null,
        menu_id: '1031052',

        report1: [ ],
        selectedReport:null,

        
    }),

    watch: {
        selectedCompany: function (value) {
            if (value) {
                this.getPeriodByMonth();
            }
        },
        selectedMonth(value) {
            if (value) {
                this.getPeriodByMonth();
                //this.getMonthInfo();
            }
        },
        selectedPeriod(value) {
            if (value) {
                this.getMonthInfo();
            }
        }

    },

    created() {
      try {
        this.reportjs = require("@/report/10/31/1031052.js");
        this.reportjs = this.reportjs.default;
      } catch(e) {
        console.log(e.message)
      }

      this.prepareCommonData();
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        lstType: function() {
          return [
            { CODE: 'ALL', NAME: this.$t("select_all")} ,
            { CODE: ">0", NAME: "> 0" } ,
            { CODE: ">=0", NAME: ">= 0" } ,
            { CODE: "=0", NAME: "= 0" } ,
            { CODE: "<0", NAME: "< 0" } ,
          ];
        }
    },

    methods: {

        async orgchanged(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                this.wgList = await this._getWorkGroup(this.selectedCompany);
                
                let parentCodes = [
                    "HR0009", "HR0022", "HR0017", 'HR0030'
                ];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);
                this.nationList = listCommonCode[0];

                this.nationList.unshift( {CODE:'ALL', NAME: this.$t('select_all')} );
                this.wgList.unshift( {PK:'ALL', TEXT:  this.$t('select_all')} );

                this.selectedNation = "ALL";
                this.selectedWg = "ALL";

                this.statusList = listCommonCode[1];
                this.salPeriodListCommonCode = listCommonCode[3];

                try {
                  this.report1 = await  this.reportjs.getReportList(this);
                } catch(e) { }

                this.getPeriodByMonth();
            }
        },

        async prepareCommonData() {
            this.orgList = await this._getOrgByUser(this.user.PK);

            this.paramsMonthInfo = ["FROM", "TO", "CLOSE_YN", "PROCESS_YN", "ACTIVE_YN", "ALLOWS", "ALLOW_COUNT", "COST_CENTER"];
            this.monthInfo = this._initObject(this.paramsMonthInfo);
        },

        async getPeriodByMonth(){
            this.salPeriodList = await this._getSalaryPeriodByMonth(this.selectedCompany, this.selectedMonth)
            try {
                this.selectedPeriod = this.salPeriodList[0].CODE;
            } catch {}
        },

        selectEmployee() {
            this.$refs.employeeDialog.dialogIsShow = true;
        },
        onReturnEmp(data) {
            if (!!!data) return;

            if (!Array.isArray(data)) {
                this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
                this.selectedEmpPK = data.PK;
            } else {
                data = data[0];

                this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
                this.selectedEmpPK = data.PK;
            }
        },

        async getMonthInfo() {
            const dso = {
                type: 'control',
                selpro: 'hr_sel_1031052_get_info',
                para: [this.selectedMonth, this.selectedOrg, this.selectedPeriod]
            }

            const dso2 = {
              type: 'process',
              updpro: 'hr_pro_1031052_check_exists',
              para: [this.selectedMonth, this.selectedOrg, this.selectedPeriod]
            }

            const result = await this._dsoCall(dso, 'select', false);
            const result2 = await this._dsoCall(dso2, 'process', false);

            if (result) {

                this.monthInfo = result;
                if (this.monthInfo) {
                    this.selectedFromDate = this.monthInfo["FROM"];
                    this.selectedToDate = this.monthInfo["TO"];
                    this.allowance_include = this.monthInfo["ALLOWS"];

                    if (this.monthInfo["CLOSE_YN"] === 'Y') {
                        this.salaryStatus = this.$t("this_month_closed");
                        this.isDisabled = true;
                    } else if (this.monthInfo["CLOSE_YN"] === "") {
                        this.salaryStatus = this.$t("this_month_not_register");
                        this.isDisabled = true;
                    } else if (this.monthInfo["PROCESS_YN"] === 'N') {
                        this.salaryStatus = this.$t("month_salary_havent_create");
                        this.isDisabled = true;
                    } else if (this.monthInfo["PROCESS_YN"]) {
                        this.salaryStatus = this.$t("month_salary_have_new_data");
                        this.isDisabled = false;
                    } else {
                        this.isDisabled = false;
                        this.salaryStatus = "";

                    }
                    this.firstLoad = true;
                }
            }

            if(result2 && result2.length >0 ) {
              let data = result2[0];
              let have_data = data["HAVE_DATA"];

              if(have_data > 0 ) {
                this.salaryStatus = this.$t('data_exists') ;
                this.isDisabled = false;
              } else {
              this.salaryStatus = this.$t('no_data') ;
              this.isDisabled = true;
              }
            }

            if( this.monthInfo.VIEW_YN !=undefined && this.monthInfo.VIEW_YN == 'N') {
              this.salaryStatus = this.$t('this_month_not_closed') ;
              this.isDisabled = true;
            }
        },

        async showButton(isInprocess) {
            this.isNotProcessing = !isInprocess;
            this.isInProcessing = isInprocess;
            this.isDisabled = isInprocess;
        },

        async onPrint() {
          try {
            await this.reportjs.print(this, this.selectedReport);
          } catch(e) {
            console.log(e.message);
          }
        }
    }
} 
</script>
