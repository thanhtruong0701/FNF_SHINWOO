<template>
	<v-container fluid class="px-0 pt-0" v-resize="onResize">
		<v-row no-gutters class="px-2 pt-1"  align="center"  justify="center">
			<v-col cols="12" lg="3" class="px-1 py-1">
				<HROrg :lstData="orgList" v-model="selectedOrg" v-bind:disabled.sync="isProcessing" ></HROrg>
			</v-col>
			<v-col cols="12" lg="8" class="px-0 py-0">
				<v-row no-gutters>
					<v-col cols="12" lg="3" class="px-1 py-1">
						<BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" v-bind:disabled.sync="isProcessing"> </BaseSelect>
					</v-col>
					<v-col cols="12" lg="6" class="px-1 py-1">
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
			<!-- :autotranslate="false"  -->
		  <BaseGridView ref='idGrid' :headertype="1"  
				:height="limitHeight" :header="header1" 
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
		firstLoad: false,

		orgList: [],
		selectedOrg: null,

		selectedEmp: '',
		selectedEmpPK: null,

		statusList: [],
		selectedStatus: 'A',


		salPeriodList: [],
		selectedPeriod: '',

		moneyList: [],
		selectedMoney: "01",

		allowance_include: '',
		allowanceList:[],
		allowanceList2:[],
		selectedMonth: null,
		selectedFromDate: '',
		selectedToDate: "",

		selectedType: ">0",
		lstType:[],

		monthInfo: {},
		paramsMonthInfo: [],

		salaryStatus: "",


		report1: [],
		header1:[],

		dso:  {
			type: 'grid',
			selpro: 'hr_rpt_1030050_payroll',
		}
	}),

	computed: {
		user: function () {
			return this.$store.getters["auth/user"];
		},
	},

	async created() {
		let js = require("./js/1031120.js");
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
			return this.windowHeight - 200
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

		async getDynamicData() {
			this.companyInfo = this.companyList.find(x => x["PK"] === this.selectedCompany );
			let parentCodes = [
				"HR0009", "HR0022", "HR0017", 'HR0040','HR0019','HR0035'
			];
			let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);
			this.statusList = listCommonCode[1];
			this.moneyList = listCommonCode[3];
			this.allowanceList = listCommonCode[4];
			this.allowanceList2 = listCommonCode[5];
			this.getSalaryPeriod();
			//this.report1 = await this._getReportList('1031050', '', this.selectedCompany);
			this.selectedType = ">0";

			let reportInfo = this.report1.find(q => q["CODE"] == '20');
			this.header1 = [
				{ title: ("Stt") , field:"INDEX" , editable: false  , type: "number", isAdditionColumn: true, fixed: true },
				{ title: ("Mã NV") , field:"EMP_ID" , editable: false  , type: "", isAdditionColumn: true , fixed: true},
				{ title: ("Họ và tên") , field:"FULL_NAME" , editable: false  , type: "", isAdditionColumn: true , fixed: true},
				{ title: ("Chức vụ") , field:"POS_TYPE" , editable: false  , type: "", isAdditionColumn: true },
				{ title: ("Bộ phận") , field:"DIV" , editable: false  , type: "", isAdditionColumn: true },
				{ title: ("Ngày vào") , field:"JOIN_DT" , editable: false  , type: "", isAdditionColumn: true},
				{ title: ("Ngày thôi việc") , field:"LEFT_DT" , editable: false  , type: "", isAdditionColumn: true},
				{ title: ("Level 1") , field:"LEVEL1_SAL" , editable: false  , type: "number", group1: "Lương Cơ Bản", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 2") , field:"BASIC_SAL" , editable: false  , type: "number", group1: "Lương Cơ Bản", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Mức lương tham gia BHXH & BHYT") , field:"SALARY_SI" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Mức lương tham gia BHTN") , field:"SALARY_UI" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 1") , field:"WT_L1" , editable: false  , type: "number", group1: "Ngày công thực tế", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 2") , field:"WT_L2" , editable: false  , type: "number", group1: "Ngày công thực tế", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 1") , field:"ABS_ALE_L1" , editable: false  , type: "number", group1: "Phép năm", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 2") , field:"ABS_ALE_L2" , editable: false  , type: "number", group1: "Phép năm", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 1") , field:"HOL_DAY_L1" , editable: false  , type: "number", group1: "Ngày lễ, tết", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 2") , field:"HOL_DAY_L2" , editable: false  , type: "number", group1: "Ngày lễ, tết", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 1") , field:"SAT_L1" , editable: false  , type: "number", group1: "Saturday off-Company Arrange", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 2") , field:"SAT_L2" , editable: false  , type: "number", group1: "Saturday off-Company Arrange", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 1") , field:"ABS_WED_FUN_L1" , editable: false  , type: "number", group1: "Nghỉ chế độ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 2") , field:"ABS_WED_FUN_L2" , editable: false  , type: "number", group1: "Nghỉ chế độ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 1") , field:"TOTAL_WT_HT_ABS_L1" , editable: false  , type: "number", group1: "Tổng số ngày cty trả lương", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Level 2") , field:"TOTAL_WT_HT_ABS_L2" , editable: false  , type: "number", group1: "Tổng số ngày cty trả lương", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("PN còn lại") , field:"ALE_UNUSE" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Lương ngày công") , field:"TOTAL_WT_HT_ABS_AMT" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("150%") , field:"OT_L1" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV1", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("210%") , field:"NT_45_L1" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV1", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("200%") , field:"ST_L1" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV1", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("300%") , field:"HT_L1" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV1", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("30%") , field:"NT_30_L1" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV1", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("150%") , field:"OT_L2" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV2", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("210%") , field:"NT_45_L2" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV2", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("200%") , field:"ST_L2" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV2", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("300%") , field:"HT_L2" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV2", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("30%") , field:"NT_30_L2" , editable: false  , type: "number", group1: "Số giờ tăng ca", group2: "LV2", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("150%") , field:"OT_AMT" , editable: false  , type: "number", group1: "Lương tăng ca", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("210%") , field:"NT_45_AMT" , editable: false  , type: "number", group1: "Lương tăng ca", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("200%") , field:"ST_AMT" , editable: false  , type: "number", group1: "Lương tăng ca", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("300%") , field:"HT_AMT" , editable: false  , type: "number", group1: "Lương tăng ca", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("30%") , field:"NT30_AMT" , editable: false  , type: "number", group1: "Lương tăng ca", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Số năm thâm niên từ tháng  thứ 6") , field:"SENIORITY" , editable: false  , type: "number", group1: "Phụ cấp", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Thâm niên") , field:"ALLOW_K2_AMT" , editable: false  , type: "number", group1: "Phụ cấp", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Công việc") , field:"ALLOW_A1_AMT" , editable: false  , type: "number", group1: "Phụ cấp", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Số con nhỏ dưới 6 tuổi") , field:"CHILDREN_S_6" , editable: false  , type: "number", group1: "Phụ cấp", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Phụ nữ") , field:"ALLOW_K1_AMT" , editable: false  , type: "number", group1: "Phụ cấp", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Nuôi con nhỏ") , field:"ALLOW_K3_AMT" , editable: false  , type: "number", group1: "Phụ cấp", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Bữa ăn") , field:"ALLOW_K4_AMT" , editable: false  , type: "number", group1: "Phụ cấp", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Thanh Toán Phép năm  khi nghỉ việc") , field:"ALE_STOP_AMT" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Truy lãnh") , field:"RETURN_PIT" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Tổng thu nhập chịu thuế") , field:"INCOME_AMT_2" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Thu nhập tính thuế") , field:"INCOME_AMT" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("BHXH(8%)") , field:"SOCIAL_AMT" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("BHYT(1,5%)") , field:"HEALTH_AMT" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("BHTN(1%)") , field:"UNEMP_INS" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Công đoàn") , field:"UNION_AMT" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Thuế TNCN") , field:"INCOME_TAX" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Truy thu") , field:"ADVANCE_NO_PIT" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Trừ thẻ BHYT 4.5% (nghỉ việc -VPHĐLĐ)") , field:"HEALTH_CARD_AMT" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Break Contract(trừ 1/2 tháng lương CB)") , field:"BREAK_CONTRACT_AMT" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Tạm ứng ") , field:"ADVANCE_AMT" , editable: false  , type: "number", group1: "Deduction / Các khoản khấu trừ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Tổng số tháng làm việc") , field:"STLV" , editable: false  , type: "number", group1: "Severance Allowance/Trợ cấp Thôi việc", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Tổng số tháng tg BHTN") , field:"SEVERANCE_MONTH" , editable: false  , type: "number", group1: "Severance Allowance/Trợ cấp Thôi việc", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Tổng số tháng không tg BHTN") , field:"NOT_UNEMP_MON" , editable: false  , type: "number", group1: "Severance Allowance/Trợ cấp Thôi việc", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Số tiền trợ cấp thôi việc") , field:"SEVERANCE_AMT" , editable: false  , type: "number", group1: "Severance Allowance/Trợ cấp Thôi việc", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Thực nhận") , field:"NET_AMT" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Số tài khoản") , field:"ACCOUNT" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("BHXH(17.5%)") , field:"SOCIAL_COMPANY" , editable: false  , type: "number", group1: "Công ty thanh toán tiền Bảo hiểm cho NLĐ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("BHYT(3%)") , field:"HEALTH_COMPANY" , editable: false  , type: "number", group1: "Công ty thanh toán tiền Bảo hiểm cho NLĐ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("BHTN(1%)") , field:"UNEMP_COM_INS" , editable: false  , type: "number", group1: "Công ty thanh toán tiền Bảo hiểm cho NLĐ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("KPCĐ(2%)") , field:"UNION_COMPANY" , editable: false  , type: "number", group1: "Công ty thanh toán tiền Bảo hiểm cho NLĐ", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Người phụ thuộc") , field:"FAMILY_DEPEND" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Bản thân") , field:"DEDUCT_PIT" , editable: false  , type: "number", isAdditionColumn: true , format: "###,###,###.##" , summaryType:'sum'},
				{ title: ("Mst") , field:"TAX_CODE" , editable: false  , type: "", isAdditionColumn: true },
				{ title: ("CMND") , field:"PERSONAL_ID" , editable: false  , type: "", isAdditionColumn: true}
			]
			
			//await this.getHeader(this, reportInfo, 6, 10);
			this.dso.selpro = "HR_RPT_1030050_PAYROLL_GHS";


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

		async getSalaryPeriod() {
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

		async getMonthInfo() {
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


			if (result2 && result2.length > 0) {
				let data = result2[0];
				let have_data = data["HAVE_DATA"];

				if (have_data > 0) {
					this.salaryStatus = this.$t('data_exists');
					this.isDisabled = false;
				} else {
					this.salaryStatus = this.$t('no_data');
					this.isDisabled = true;
				}
			}


		},


		async onSearch() {
			let p_param = [this.selectedOrg, /* this.selectedSalType === 1 ? 'A' : 'R' */ this.selectedStatus, this.selectedType, this.selectedEmpPK, this.selectedMonth, this.selectedPeriod, this.selectedMoney];
			this.dso.para = [...p_param];
			//this.dso.selpro = "hr_rpt_1030050_PAYROLL_SUM_DY";
			await this.$refs.idGrid.onSearch(this.dso);
		},
	}

} 
</script>    