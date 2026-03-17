<template>
	<v-container fluid class="px-0 pt-0" v-resize="onResize">
		<v-row no-gutters class="px-2 pt-1"  align="center"  justify="center">
			<v-col cols="12" lg="3" class="px-1 py-1">
				<HROrg :lstData="orgList" v-model="selectedOrg" v-bind:disabled.sync="isProcessing" ></HROrg>
			</v-col>
			<v-col cols="12" lg="8" class="px-0 py-0">
				<v-row no-gutters>
					<!-- <v-col cols="12" lg="3" class="px-1 py-1">
						<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" v-bind:disabled.sync="isProcessing"> </BaseSelect>
					</v-col> -->
					<v-col cols="12" lg="9" class="px-1 py-1">
						<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('salary_period')" :lstData="salPeriodList" v-model="selectedPeriod" :disabled="isProcessing"> </BaseSelect>
					</v-col>
					<v-col cols="12" lg="3" class="px-1 py-1">
						<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('money_kind')" :lstData="moneyList" v-model="selectedMoney" :disabled="isProcessing"> </BaseSelect>
					</v-col>
				</v-row>
			</v-col>
			
			<v-col cols="12" lg="1" class="px-1 py-1">
				<v-row no-gutters>
					<v-spacer></v-spacer>
					<BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"      @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
				</v-row>
			</v-col>
		</v-row>

		<v-row no-gutters class="px-2 py-0"  align="center">
			<v-col cols="12" lg="3" class="px-0 py-0">
				<v-row no-gutters>
					<v-col cols="12" lg="10" class="px-1 py-1">
						<BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly ></BaseInput>
					</v-col>
					<v-col cols="12" lg="2" class="px-1 py-1" >
						<v-row no-gutters>
							<BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  v-bind:disabled.sync="isProcessing" />
						</v-row>
						
					</v-col>
				</v-row>
			</v-col>

			<v-col cols="12" lg="8" class="px-0 py-0">
				<v-row no-gutters>
					<v-col cols="12" lg="3" class="px-1 py-1">
						<BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('month')"  class="px-0" :readonly="isProcessing" :clearable="false"></BaseDatePicker>
					</v-col>
					<v-col cols="12" lg="3" class="px-1 py-1">
						<BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('from')"  class="px-0" :readonly="true" :clearable="false"></BaseDatePicker>
					</v-col>
					<v-col cols="12" lg="3" class="px-1 py-1">
						<BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')"  class="px-0" :readonly="true" :clearable="false"></BaseDatePicker>
					</v-col>
					<v-col cols="12" lg="3" class="px-1 py-1">
						<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstType" v-model="selectedType" :disabled="isProcessing"> </BaseSelect>
					</v-col>
				</v-row>
			</v-col>

			<v-col cols="12" lg="1" class="px-1 py-1">
				<v-row no-gutters align="center" justify="center">
					<v-spacer></v-spacer>
					<span class="red--text">{{ salaryStatus }}</span>
				</v-row>
			</v-col>
		</v-row>

		<BaseTabs ref="tabs" @tabchanged="onChangeTab">
			<BaseTab :name="$t('salary_total')">
				<!-- :autotranslate="false"  -->
				<BaseGridView ref='idGrid' :headertype="1"  
				:height="limitHeight" :header="headerTotal" 
				:showaggregates="true" :showstatusbar="true"
				:autotranslate="false"
				></BaseGridView>
			</BaseTab>

			<BaseTab :name="$t('salary_t1')" :eager="false">
				<BaseGridView ref='idGridT1' :headertype="1"  
				:height="limitHeight" :header="header1" 
				:showaggregates="true" :showstatusbar="true"
				:autotranslate="false"
				></BaseGridView>
			</BaseTab>

			<BaseTab :name="$t('salary_t2')" :eager="false">
				<BaseGridView ref='idGridT2' :headertype="1"  
				:height="limitHeight" :header="header2" 
				:showaggregates="true" :showstatusbar="true"
				:autotranslate="false"
				></BaseGridView>
			</BaseTab>
		</BaseTabs>
			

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
		companyList:[],
		companyInfo:null,
		selectedCompany: null,
		isDisabled: true,
		firstLoad: false,

		orgList: [],
		selectedOrg: null,

		selectedEmp: '',
		selectedEmpPK: null,

		statusList: [],
		selectedStatus: 'ALL',


		salPeriodList: [],
		selectedPeriod: '',

		moneyList: [],
		selectedMoney: "01",

		allowance_include: '',

		selectedMonth: null,
		selectedFromDate: '',
		selectedToDate: "",

		selectedType: ">0",
		lstType:[],

		monthInfo: {},
		paramsMonthInfo: [],

		salaryStatus: "",


		report1: [],
		headerTotal:[],
    	header1:[],
    	header2:[],

		dso:  {
			type: 'grid',
			selpro: 'hr_rpt_1030050_payroll',
		},
	}),

	computed: {
		user: function () {
			return this.$store.getters["auth/user"];
		},
	},

	async created() {
		let js = require("./js/1031121.js");
		if(!!js) {
			Object.assign(this, js.default);
		}
		
		
		this.prepareCommonData();
	},

	computed: {
		user: function () {
			return this.$store.getters["auth/user"];
		},
		limitHeight() {
			return this.windowHeight - 270
		}
	},

	watch:{
		selectedOrg: function(value){
			if(!!value) {
				let selOrg = this.orgList.find( q=> q["PK"]  == value );
				this.selectedCompany = selOrg["TCO_COMPANY_PK"];
				this.getDynamicData();
			}
		},
		selectedStatus: function(value){
			if(value && this.selectedOrg){
				this.getSalaryPeriod();
			}
		},
		selectedMonth(value){
			if(value){
				this.getMonthInfo();
			}
		},
		selectedPeriod(value){
			if(value){
				this.getMonthInfo();
			}
		}

	},

	methods: {
		async prepareCommonData(){
			this.companyList = await this._getCompany();
			this.orgList = await this._getOrgByUser(this.user.PK);

			this.paramsMonthInfo = [ "FROM", "TO", "CLOSE_YN", "PROCESS_YN", "ACTIVE_YN", "ALLOWS", "ALLOW_COUNT", "COST_CENTER"];
			this.monthInfo =this._initObject(this.paramsMonthInfo);

			this.lstType = [
				{ CODE: 'ALL', NAME: this.$t("select_all")} ,
				{ CODE: ">0", NAME: "> 0" } ,
				{ CODE: ">=0", NAME: ">= 0" } ,
				{ CODE: "=0", NAME: "= 0" } ,
				{ CODE: "<0", NAME: "< 0" } ,
			];
			//await this.getDynamicData();
		},

		
		selectEmployee(){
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

		async getDynamicData(){
			this.companyInfo = this.companyList.find(x => x["PK"] === this.selectedCompany );

			let parentCodes = [
					"HR0009", "HR0022", "HR0017", 'HR0040'
			] ;
			let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
			this.statusList = listCommonCode[1];
			this.moneyList = listCommonCode[3];
			this.getSalaryPeriod();
			this.report1 = await this._getReportList('1031050', '', this.selectedCompany);
			this.selectedType = ">0";

			await this.wait(500);

			await this.onChangeHeader();
		},

		selectEmployee(){
			this.$refs.employeeDialog.dialogIsShow = true;
		},
		onReturnEmp(data){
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

		async getSalaryPeriod(){
			this.salPeriodList = [];
			const dso = {
				type: 'grid',
				selpro: 'hr_sel_1030040_get_period_v2',
				para: [this.selectedOrg, this.selectedStatus]
			}

			const result = await this._dsoCall(dso, 'select', false)
			if (result) {
				this.salPeriodList = result;
				if (this.salPeriodList[0].CODE) {
					this.selectedPeriod = this.salPeriodList[0].CODE;
					if (!this.firstLoad)
						this.getMonthInfo();
				}

			} else {
				this.salPeriodList = [];
			}
		},

		async getMonthInfo(){
			const dso = {
				type: 'control',
				selpro: 'hr_sel_1030040_get_info',
				para: [this.selectedMonth, this.selectedOrg, this.selectedPeriod]
			}

			const dso2 = {
				type: 'process',
				updpro: 'hr_pro_1030040_check_exists',
				para: [this.selectedMonth, this.selectedOrg, this.selectedPeriod]
			}

			const result = await this._dsoCall(dso, 'select', false);
			const result2 = await this._dsoCall(dso2, 'process', false);

			if(result) {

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
		},

		async onChangeHeader(){
			let reportInfo = this.report1.find(q => q["CODE"] == '20');
			this.headerTotal =  await this.getHeader(this, reportInfo, 7, 9);

			let reportInfo1 = this.report1.find(q => q["CODE"] == '21');
			this.header1 =  await this.getHeader(this, reportInfo1, 7, 9);

			let reportInfo2 = this.report1.find(q => q["CODE"] == '22');
			this.header2 =  await this.getHeader(this, reportInfo2, 8, 9);
		},

		async onChangeTab(activeTab) {
			try {
				if(activeTab == 0) {
					let reportInfo = this.report1.find(q => q["CODE"] == '20');
					this.headerTotal =  await this.getHeader(this, reportInfo, 7, 9);
				}

				if(activeTab == 1) {
					
					let reportInfo = this.report1.find(q => q["CODE"] == '21');
					this.header1 =  await this.getHeader(this, reportInfo, 7, 9);
				}

				if(activeTab == 2) {
					let reportInfo = this.report1.find(q => q["CODE"] == '22');
					this.header2 =  await this.getHeader(this, reportInfo, 8, 9);
				}
			} catch {}
		},

		async onSearch() {
			let p_param = [this.selectedOrg, /* this.selectedSalType === 1 ? 'A' : 'R' */ this.selectedStatus, this.selectedType, this.selectedEmpPK, this.selectedMonth, this.selectedPeriod, this.selectedMoney];
			this.dso.para = [...p_param];

			let activeTab = this.$refs.tabs.getActiveTabIndex();

			if (activeTab == 0) {
				this.dso.selpro = this.companyInfo["PARTNER_ID"] == "DY" || this.companyInfo["PARTNER_ID"] == "DTB" ? "hr_rpt_1030050_PAYROLL_SUM_DY" : "hr_rpt_1030050_PAYROLL_SUM_SP";
				await this.$refs.idGrid.onSearch(this.dso);
			}

			if (activeTab == 1) {
				this.dso.selpro = this.companyInfo["PARTNER_ID"] == "DY" || this.companyInfo["PARTNER_ID"] == "DTB" ? "hr_rpt_1030050_PAYROLL_1_DY" : "hr_rpt_1030050_PAYROLL_1_sp";
				await this.$refs.idGridT1.onSearch(this.dso);
			}

			if (activeTab == 2) {
				this.dso.selpro = this.companyInfo["PARTNER_ID"] == "DY" || this.companyInfo["PARTNER_ID"] == "DTB" ? "hr_rpt_1030050_PAYROLL_2_DY" : "hr_rpt_1030050_PAYROLL_2_sp";
				await this.$refs.idGridT2.onSearch(this.dso);
			}

		},
	}

} 
</script>    