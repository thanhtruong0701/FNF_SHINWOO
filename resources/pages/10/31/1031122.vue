<template>
	  <v-container fluid class="px-0 pt-0">
		<v-card outlined tile v-resize="onResize" >
			<v-row align="center" justify="center" no-gutters>
				<v-col cols="12" lg="3" align="center" class="px-1 py-1">
					<HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged" :disabled="isInProcessing"></HROrg>
				</v-col>
				<!-- <v-col cols="12" lg="3" align="center" class="px-1 py-1">
					<BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList" v-model="selectedWg" :disabled="isInProcessing"> </BaseSelect>
				</v-col> -->
				<v-col cols="12" lg="3" align="center" class="px-1 py-1">
					<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" :disabled="isInProcessing"> </BaseSelect>
				</v-col>
				<v-col cols="12" lg="6" align="center" class="px-1 py-1">
					<v-row no-gutters>
						<BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly></BaseInput>
						<BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  :disabled="isInProcessing" />
						<v-spacer></v-spacer>
						<span class="red--text">{{ salaryStatus }}</span>
						<v-spacer></v-spacer>
						<BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"      @onclick="onSearch" v-bind:disabled.sync="isProcessing" />

					</v-row>
				</v-col>
				<v-col cols="12" lg="3" align="center" class="px-1 py-1">
					
				</v-col>
			</v-row>

			<v-row align="center" justify="center" no-gutters>
				<v-col cols="12" lg="3" align="center" class="px-1 py-1">
					<BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_mon')"  class="px-0" :clearable="false"></BaseDatePicker>
				</v-col>
				<v-col cols="12" lg="3" align="center" class="px-1 py-1">
					<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('period')" :lstData="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </BaseSelect>
				</v-col>
				<v-col cols="12" lg="3" align="center" class="px-1 py-1">
					<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report1" v-model="selectedReport" :disabled="isInProcessing"> </BaseSelect>
				</v-col>
				<v-col cols="12" lg="3" align="center" class="px-1 py-1">
					<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstType" v-model="selectedType" :disabled="isInProcessing"> </BaseSelect>
				</v-col>
			</v-row>

		</v-card>

        <BaseGridView ref='idGrid' :headertype="1"  
            :height="limitHeight" :header="header" 
            :showaggregates="true" :showstatusbar="true"
        ></BaseGridView>
			

		<employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
	</v-container>
</template>



<script>
import moment from "moment";
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import HROrg from '@/components/part/10/controls/hr_organization.vue';

export default {
	layout: 'default',
	middleware: 'user',

	components: {
		'employee-dialog': EmployeeDialog,
		HROrg,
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

        header:[],
        dso: {
            type:"grid",
            selpro:null
        }
	}),

	async created() {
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
		limitHeight() {
			return this.windowHeight - 270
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

	watch:{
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
        },
        selectedReport(value) {
            try {
                this.$refs.idGrid.Clear();
            }catch{}
            this.readExcel();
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
                    let list = ['01', '20', '21', '22'];
                    this.report1 = await  this.reportjs.getReportList(this);
                    this.report1 = this.report1.filter(q => list.includes(q.CODE));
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

        async readExcel(){
            this.isProcessing = true;
            let obj = await this.reportjs.readExcel(this, this.selectedReport);
            this.header = obj.header;
            this.dso.selpro = obj.selpro;

            console.log(this.header)

            await this.wait(2000);
            this.isProcessing = false;
        },

		async onSearch(){
            this.dso.para =  [this.selectedOrg, this.selectedType, this.selectedEmpPK, this.selectedMonth, this.selectedPeriod];

            this.$refs.idGrid.onSearch(this.dso);
		}
	}

} 
</script>    