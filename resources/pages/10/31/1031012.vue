<template>
	<v-container fluid class="px-0 pt-0" >
		<v-row class="px-4 py-1" justify="center" align="center">
			<v-col cols="12" lg="3" class="py-1 px-1">
				<BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" > </BaseSelect>
			</v-col>

			<v-col cols="12" lg="3" class="py-1 px-1">
				<BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('period')" :lstData="periodList" v-model="selectPeriod" > </BaseSelect>
			</v-col>

			<v-col cols="12" lg="2" class="py-1 px-1">
				<BaseDatePicker year default v-model="selectYear" outlined  :label="$t('year')"  class="px-0" :clearable="false"></BaseDatePicker>
			</v-col>
			<v-col cols="12" lg="1" class="py-1 px-1">
				<v-row no-gutters>
					<v-spacer></v-spacer>
					<BaseButton btn_type="default" icon_type="add" :btn_text="$t('generate')"     @onclick="onGenerate" v-bind:disabled.sync="isProcessing" />
				</v-row>
			</v-col>

			<v-col cols="12" lg="3" class="py-1 px-1">
				<v-row no-gutters>
					<v-spacer></v-spacer>
					<BaseButton btn_type="default" icon_type="close" :btn_text="$t('close')"         @onclick="actionProcess='CLOSE'; onProcessConfirm('CLOSE', onOpenClose)" v-bind:disabled.sync="isProcessing" />
					<BaseButton btn_type="default" icon_type="open" :btn_text="$t('open')"           @onclick="actionProcess='OPEN'; onProcessConfirm('OPEN', onOpenClose)" v-bind:disabled.sync="isProcessing" />
					<BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"           @onclick="actionProcess='SAVE'; onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isProcessing" />
				</v-row>
			</v-col>
		</v-row>

		<BaseGridView :headertype="1" ref='idGrid'
			:editable="true" :fixselectionmode="'singlecell'"
			:height="limitHeight"
			:header="header"
			:id="'idGrid'"  :customTables="['THR_CLOSE']" :menu_cd="'1031012'" allow-save-custom
		></BaseGridView>



		<v-dialog id="regisn_generate" max-width="600" v-model="dialogIsShow">
			<v-card>
				<v-card-title class="headline primary-gradient white--text py-2">
					<span>{{ $t("generate_period") }}</span>
					<v-spacer></v-spacer>
					<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
				</v-card-title>
				<v-card-text>
					<v-row>
						<v-col cols="12" lg="4" class="px-1 py-1">
							<BaseDatePicker month default v-model="selectGenerateMonth" outlined  :label="$t('month')"  class="px-0" :clearable="false"></BaseDatePicker>
						</v-col>
						<v-col cols="12" lg="4" class="px-1 py-1">
							<BaseDatePicker default v-model="selectGenerateFrom" outlined  :label="$t('left_dt_from')"  class="px-0" :clearable="false"></BaseDatePicker>
						</v-col>
						<v-col cols="12" lg="4" class="px-1 py-1">
							<BaseDatePicker default v-model="selectGenerateTo" outlined  :label="$t('left_dt_to')"  class="px-0" :clearable="false"></BaseDatePicker>
						</v-col>
					</v-row>
					<v-row>
						<v-spacer></v-spacer>
						<BaseButton btn_type="default" icon_type="confirm" :btn_text="$t('confirm')"         @onclick="onProcessConfirm('confirm', onGenerateResignPeriod)" v-bind:disabled.sync="isProcessing" />
					</v-row>
				</v-card-text>
			</v-card>
		</v-dialog>
		
	</v-container>
</template>

<script>
import moment from "moment";

export default {
	layout: 'default',
    middleware: 'user',
    components: {  },

	data: () => ({
		selectedCompany:null, 
		selectPeriod: null, 
		selectYear:null,
		actionProcess:null,
		isHeaderLoaded:false,
		dialogIsShow:false,
		selectGenerateMonth:null,
		selectGenerateFrom:null,
		selectGenerateTo:null,

		companyList:[],
		periodList:[],
		header:[],

		dso:{
			type:'grid',
			selpro:'hr_sel_1031012_period_close',
			updpro:'hr_upd_1031012_period_close',
			elname: [
				'_rowstatus','PK', 'FROM_DT', 'TO_DT'
			],  
		},
		
		dsoGetSalPeriod: {
			type: 'list',
			selpro: 'hr_sel_1031012_sal_period',
		},

		dsoGenerateSalPeriod: {
			type: 'process',
			updpro: 'hr_pro_1031012_sal_period_gen',
		},

		dsoGenerateResignTimes: {
			type: 'process',
			updpro: 'hr_pro_1031012_sal_resign_gen',
		},

		dsoOpenClose: {
			type: 'process',
			updpro: 'hr_pro_1031012_open_close',
		}
    }),

	created() { 
	},

	async mounted() { 
		this.companyList = await this._getCompanyByUser(this.user.PK);
	},

	computed:
    {
		user: function()
		{
			return this.$store.getters["auth/user"];
		},
		limitHeight() { return this.windowHeight - 220 }
    },

	watch:{
		selectedCompany(value){
			this.selectPeriod = null;
            this.getSalaryPeriod();
		},
		selectYear(value) {
			setTimeout(() => {
				this.onSearch();
			}, 500);
			
		},
		selectPeriod(value) {
			setTimeout(() => {
				this.onSearch();
			}, 500);
		}
    },


	methods: {
		createHeader() {
            this.header = [
				{ title: ("period")        , field: "KIND_OF_SALARY", editable: false, datasource: { KEY: 'KIND_OF_SALARY', VALUE:'TEXT', data: this.periodList}, width: 300 },
                { title: ("work_mon")       , field: "WORK_MON", editable: false, type: "month" },
                { title: ("times")          , field: "TIMES", editable: false, type: "" },

                { title: ("from_dt")        , field: "FROM_DT", editable: true, type: "date" },
                { title: ("to_dt")          , field: "TO_DT", editable: true, type: "date" },

                { title: ("close_yn")       , field: "CLOSE_YN", editable: false, type: "boolean"},
                { title: ("close_dt")        , field: "CLOSE_DT", editable: false, type: "" },
				{ title: ("close_by")        , field: "CLOSE_BY", editable: false, type: "" },


				{ title: ("pk")        , field: "PK", editable: false, type: "", visible: false },
            ];
        },

		async getSalaryPeriod() {
            let dso = {...this.dsoGetSalPeriod, para: [ this.selectedCompany ] } 
              
            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                this.periodList = result;
            } else {
                this.periodList = []
            }
			this.createHeader();
        },

		async onSearch(){
			this.dso.para = [ this.selectedCompany, this.selectPeriod,  this.selectYear ];
            this.$refs.idGrid.onSearch(this.dso);
		},

		async onGenerate(){
			let periodInfo = this.periodList.find(q => q.PK == this.selectPeriod);

			if(periodInfo.KIND_OF_SALARY == 1) {
				this.dsoGenerateSalPeriod.para = [this.selectedCompany, this.selectPeriod,  this.selectYear ];
				const result = await this._dsoCall(this.dsoGenerateSalPeriod, 'process', true);

				if(result) {
					this.onSearch();
				}
			}else {
				this.dialogIsShow= true;
			}

		},

		async onGenerateResignPeriod(){
			this.dsoGenerateResignTimes.para = [this.selectedCompany, this.selectPeriod,  this.selectGenerateMonth, this.selectGenerateFrom, this.selectGenerateTo];
			const result = await this._dsoCall(this.dsoGenerateResignTimes, 'process', true);
			if(result) {
				this.dialogIsShow = false;
				this.onSearch();
			}
		},

		async onSave() {
			this.dso.para = [ this.selectedCompany, this.selectPeriod,  this.selectYear ];
			this.$refs.idGrid.onSave(this.dso);
		},

		async onOpenClose() {
			let periodInfo = this.$refs.idGrid.onSelectedData();
			this.dsoOpenClose.para = [periodInfo.PK, this.actionProcess];

			const result = await this._dsoCall(this.dsoOpenClose, 'process', true);
			if(result) {
				this.onSearch();
			}
		}
	}

}
</script>

<style>

</style>