<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,80)">
            <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('workgroup')" :lstData="lstWg" v-model="selectedWg"> </BaseSelect>
            <v-row no-gutters colspan="3">
                <v-col cols="12" lg="6" class="pr-1">
                    <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation" :lstData="lstNation" item-text="NAME" item-value="CODE"   />
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                    <BaseSelect colspan="3" :outlined="true" :label="$t('status')" v-model="selectedStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"   />
                </v-col>
            </v-row>
  
  
            <GwFlexBox colspan="3"  class="py-1" justify="end">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
            </GwFlexBox>
  
            <v-row no-gutters colspan="3">
                <v-col cols="12" lg="6" class="pr-1">
                  <BaseSelect :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"   />
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <BaseInput  :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>
                </v-col>
            </v-row>
  
            <v-row no-gutters colspan="3">
                <v-col cols="12" lg="6" class="pr-1">
                  <BaseSelect :label="$t('doc_status')" :outlined="true" v-model="selectedDocStatus" :lstData="lstDocStatus"  item-text="NAME" item-value="CODE"  />
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <BaseInput  :outlined="true" :clearable="false"  :label="$t('doc_no')" v-model="selectedDocNo" @keyPressEnter="onSearch"  ></BaseInput>
                </v-col>
            </v-row>
  
            <v-row no-gutters colspan="3">
                <v-col cols="12" lg="6" class="pr-1">
                  <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('work_from')"  class="px-0" :clearable="false" start></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('work_to')" default class="px-0" :clearable="false"></BaseDatePicker>
                </v-col>
            </v-row>
  
            <v-row no-gutters align="center" justify="center" colspan="3">
              <v-col cols="12" :lg="4" class="px-1 ">
                  <table class="" width="100%">
                      <tr>
                          <td><BaseSelect :label="$t('set_doc_status')" :outlined="true" v-model="selectedDocStatusSet" :lstData="lstDocStatusSet"  item-text="NAME" item-value="CODE"  /></td>
                          <td width="25px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"  @onclick="onSetGrid('CONFIRM')" /></td>
                      </tr>
                  </table>
              </v-col>
                <v-col cols="12" :lg="8" class="px-1 ">
                  <table class="" width="100%">
                      <tr>
                          <td><BaseInput :outlined="true" :label="$t('confirm_note')" v-model="selectedConfirmNote" class="white" /></td>
                          <td width="25px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"  @onclick="onSetGrid('CONFIRM_NOTE')" /></td>
                      </tr>
                  </table>
              </v-col>
            </v-row>
            
            <v-row colspan="12"  class="flex-row" justify="start"  no-gutters>
                <BaseCheckbox class="px-1"  v-model="isShowDate"  :label="$t('date_in_out')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox>
                <BaseCheckbox class="px-1"  v-model="isShowOT1"  :label="$t('ot_01')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox>
                <BaseCheckbox class="px-1"  v-model="isShowOT2"  :label="$t('ot_02')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox>
                <BaseCheckbox class="px-1"  v-model="isShowOT3"  :label="$t('ot_03')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox>
                <BaseCheckbox class="px-1"  v-model="isShowRealTime"  :label="$t('real_time')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox>
                <BaseCheckbox class="px-1"  v-model="isShowAllType"  :label="$t('all_ot_type')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox>
            </v-row>
  
            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'"  
                :rowsheight="100" 
            ></BaseGridView>
  
        </GwGridLayout>
    </v-container>  
  </template>
  
  
  <script>
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    export default {
        layout: 'default',
        middleware: 'user',
        components: { 
            'hr-basic-filter' :HRBasicFilter ,
            'employee-dialog' :EmployeeDialog ,
            HROrg,
        },
  
    
        data: () => ({
            header:[],
            lstOrg:[],
            lstNation:[],
            lstStatus:[],
            lstEmpType:[],
            lstWg: [],
            lstDocType:[],
            lstDocStatus:[],
            lstConfirm:[],
            lstAbs:[],
            lstDocStatusSet:[],

            isShowDate:'Y',
            isShowOT1: 'Y',
            isShowOT2: 'N',
            isShowOT3: 'N',
            isShowRealTime: 'Y',
            isShowAllType:'N',
  
            gridHeight: 0,
            isPrinting:false,
            selectedCompany:null,
            selectedOrg:null,
            selectedNation:null,
            selectedStatus:null,
            selectedEmpType:null,
            searchText:'',
            selectedWg:null,
            selectedDocType:null,
            selectedDocStatus:null,
            selectedDocNo:"",
            selectedFromDate:null,
            selectedToDate: null,
            selectedDocStatusSet:null,
            selectedConfirmNote: null,
  
            dso:{
              type: 'grid',
              selpro: 'ea_sel_1310070_hr_ot',
              updpro: 'ea_upd_1310070_hr_ot',
              elname: [
                "_rowstatus", "TED_EDOC_MASTER_V2_PK", "PK", "CONFIRM", "CONFIRM_NOTE", 'HR_WORK_TIME', 'HR_OT_TIME', 'HR_NT_TIME', 'HR_NOT1_TIME', 'HR_NOT2_TIME', 'HR_BYHAND_YN'
              ]
          },
        }),

        watch: {
        	isShowDate: function (val) {
        		try {
        			let hidden = (val == 'Y' || val == true) ? false : true;

        			this.$refs.idGrid.setColumnsHidden(["FROM_DT_01", "TO_DT_01"], this.isShowOT1 == 'Y' ? hidden : true);
        			this.$refs.idGrid.setColumnsHidden(["FROM_DT_02", "TO_DT_02"], this.isShowOT2 == 'Y' ? hidden : true);
        			this.$refs.idGrid.setColumnsHidden(["FROM_DT_03", "TO_DT_03"], this.isShowOT3 == 'Y' ? hidden : true);
        		} catch (e) {
        			console.log(e.message)
        		}
        	},
        	isShowOT1: function (val) {
        		this.showColumnOT('01', val);
        	},
        	isShowOT2: function (val) {
        		this.showColumnOT('02', val);
        	},
        	isShowOT3: function (val) {
        		this.showColumnOT('03', val);
        	},
        	isShowRealTime: function (val) {
        		try {
        			let hidden = (val == 'Y' || val == true) ? false : true;
        			this.$refs.idGrid.setColumnsHidden(["REAL_DATE_IN", "REAL_TIME_IN", "REAL_DATE_OUT", "REAL_TIME_OUT", "REAL_WORK_TIME", "REAL_OT"], val == 'Y' ? hidden : true);

        			if (!hidden) {
        				hidden = (this.isShowDate == 'Y' || this.isShowDate == true) ? false : true;
        				this.$refs.idGrid.setColumnsHidden(["REAL_DATE_IN", "REAL_DATE_OUT"], hidden);
        			}
        		} catch (e) {
        			console.log(e.message)
        		}
        	},
            isShowAllType: function (val) {
        		try {
        			let hidden = (val == 'Y' || val == true) ? false : true;


        			this.$refs.idGrid.setColumnsHidden(['WORK_TIME_01', 'OT_TIME_01', 'NT_TIME_01', 'NOT1_TIME_01', 'NOT2_TIME_01'], this.isShowOT1 == 'Y' ? hidden : true);
        			this.$refs.idGrid.setColumnsHidden(['WORK_TIME_02', 'OT_TIME_02', 'NT_TIME_02', 'NOT1_TIME_02', 'NOT2_TIME_02'], this.isShowOT2 == 'Y' ? hidden : true);
        			this.$refs.idGrid.setColumnsHidden(['WORK_TIME_03', 'OT_TIME_03', 'NT_TIME_03', 'NOT1_TIME_03', 'NOT2_TIME_03'], this.isShowOT3 == 'Y' ? hidden : true);

                    this.$refs.idGrid.setColumnsHidden(['REAL_WORK_TIME', 'REAL_HT', 'REAL_OT_TIME', 'REAL_NT_TIME', 'REAL_NOT1_TIME', 'REAL_NOT2_TIME'], this.isShowRealTime == 'Y' ? hidden : true);
        		} catch (e) {
        			console.log(e.message)
        		}
        	},

        },
    
        computed: {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() {
                return this.windowHeight / 3 * 2
            },
        },
    
        async created() {
            this.lstOrg = await this._getOrgByUser(this.user.PK);
            this.prepareCommonData();
        },
    
        methods: {
            showColumnOT(type, val) {
				let cols = [`FROM_DT_${type}`, `FROM_TIME_${type}`, `TO_DT_${type}`, `TO_TIME_${type}`, `OT_${type}`];
				let colDates = [`FROM_DT_${type}`, `TO_DT_${type}`];

				try {
					let hidden = (val == 'Y' || val == true) ? false : true;
					this.$refs.idGrid.setColumnsHidden(cols, val == 'Y' ? hidden : true);

					if (!hidden) {
						hidden = (this.isShowDate == 'Y' || this.isShowDate == true) ? false : true;
						this.$refs.idGrid.setColumnsHidden(colDates, hidden);
					}
				} catch (e) {
					console.log(e.message)
				}
			},

            async prepareCommonData(){
              this.lstDocStatus = [
                { CODE: 'W', NAME: this.$t("waiting")}, 
                { CODE: 'C', NAME: this.$t("confirm")},
                { CODE: 'R', NAME: this.$t("reject")},
                { CODE: 'ALL', NAME: this.$t('select_all')},
              ];
  
              this.lstConfirm = [
                { CODE: ' ', NAME: ' '},
                { CODE: 'CONFIRM', NAME: this.$t("confirm")},
                { CODE: 'REJECT', NAME: this.$t("reject")},
              ];
  
              this.lstDocStatusSet = [
                { CODE: 'CONFIRM', NAME: this.$t("confirm")},
                { CODE: 'REJECT', NAME: this.$t("reject")},
              ];
            },
  
            async orgchanged(org_pk, org){
                if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];
  
                    let parentCodes = [
                        "HR0009","HR0022", "HR0017", 'HR0003'
                    ] ;
                    let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);
  
                    this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                    this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                    this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];
                    this.lstAbs = [...listCommonCode[3] ]
                    try {this.lstWg = [{ PK:'ALL', TEXT:this.$t("select_all") }, ...(await this._getWorkGroup(this.selectedCompany))];} catch{}
  
                    this.selectedStatus = 'A';
  
                    this.wsList = await this._getWorkShift(this.selectedCompany);
					this.holTypeList = await this._getCommonCode('COAB0140', this.selectedCompany);
  
                    this.header  = [
                        { title: ("doc_no"), field: "DOC_NO", editable: false, type: "", width: 180, fixed:true},
                        { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed:true},
                        { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 180},

                        { title: ("work_dt" ) , field:"WORK_DT" , editable: false  , type: "date"},
                        { title: ("hol_type" ) , field:"HOL_TYPE" , editable: false , type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.holTypeList }, cellclassname: this.cellClassName},
                        { title: ("work_shift"), field: "THR_WS_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'SHIFT', data: this.wsList }, width: 50 },

                        { title: ("date_in" ) , field:"FROM_DT_01" , editable: false  , type: "date", group1:this.$t('ot_time_01')},
                        { title: ("time_in" ) , field:"FROM_TIME_01" , editable: false  , type: "time", width: 80, group1:this.$t('ot_time_01')},
                        { title: ("date_out" ) , field:"TO_DT_01" , editable: false  , type: "date", group1:this.$t('ot_time_01')},
                        { title: ("time_out" ) , field:"TO_TIME_01" , editable: false  , type: "time", width: 80, group1:this.$t('ot_time_01')},
                        { title: ("ht" ) , field:"WORK_TIME_01" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_01'), hidden: true},
                        { title: ("ot" ) , field:"OT_TIME_01" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_01'), hidden: true},
                        { title: ("nt" ) , field:"NT_TIME_01" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_01'), hidden: true},
                        { title: ("nt2" ) , field:"NOT1_TIME_01" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_01'), hidden: true},
                        { title: ("nt3" ) , field:"NOT2_TIME_01" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_01'), hidden: true},
                        { title: ("total_ot" ) , field:"OT_01" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_01')},

                        { title: ("date_in" ) , field:"FROM_DT_02" , editable: false  , type: "date", group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("time_in" ) , field:"FROM_TIME_02" , editable: false  , type: "time", width: 80, group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("date_out" ) , field:"TO_DT_02" , editable: false  , type: "date", group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("time_out" ) , field:"TO_TIME_02" , editable: false  , type: "time", width: 80, group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("ht" ) , field:"WORK_TIME_02" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("ot" ) , field:"OT_TIME_02" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("nt" ) , field:"NT_TIME_02" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("nt2" ) , field:"NOT1_TIME_02" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("nt3" ) , field:"NOT2_TIME_02" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_02'), hidden: true},
                        { title: ("total_ot" ) , field:"OT_02" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_02'), hidden: true},

                        { title: ("date_in" ) , field:"FROM_DT_03" , editable: false  , type: "date", group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("time_in" ) , field:"FROM_TIME_03" , editable: false  , type: "time", width: 80, group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("date_out" ) , field:"TO_DT_03" , editable: false  , type: "date", group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("time_out" ) , field:"TO_TIME_03" , editable: false  , type: "time", width: 80, group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("ht" ) , field:"WORK_TIME_03" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("ot" ) , field:"OT_TIME_03" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("nt" ) , field:"NT_TIME_03" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("nt2" ) , field:"NOT1_TIME_03" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("nt3" ) , field:"NOT2_TIME_03" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_03'), hidden: true},
                        { title: ("total_ot" ) , field:"OT_03" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_time_03'), hidden: true},

                        { title: ("date_in" ) , field:"REAL_DATE_IN" , editable: false  , type: "date", group1:this.$t('real_working_time'), hidden: true},
                        { title: ("time_in" ) , field:"REAL_TIME_IN" , editable: false  , type: "", width: 80, group1:this.$t('real_working_time')},
                        { title: ("date_out" ) , field:"REAL_DATE_OUT" , editable: false  , type: "date", group1:this.$t('real_working_time'), hidden: true},
                        { title: ("time_out" ) , field:"REAL_TIME_OUT" , editable: false  , type: "", width: 80, group1:this.$t('real_working_time')},
                        { title: ("work_time" ) , field:"REAL_WORK_TIME" , editable: false  , type: "number", group1:this.$t('real_working_time'), hidden: true},
                        { title: ("ht" ) , field:"REAL_HT" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('real_working_time'), hidden: true},
                        { title: ("ot" ) , field:"REAL_OT_TIME" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('real_working_time'), hidden: true},
                        { title: ("nt" ) , field:"REAL_NT_TIME" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('real_working_time'), hidden: true},
                        { title: ("nt2" ) , field:"REAL_NOT1_TIME" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('real_working_time'), hidden: true},
                        { title: ("nt3" ) , field:"REAL_NOT2_TIME" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('real_working_time'), hidden: true},
                        { title: ("total_ot" ) , field:"REAL_OT" , editable: false  , type: "number", format:"###,###,###.##", group1:this.$t('real_working_time')},

                        { title: ("ht" ) , field:"HR_WORK_TIME" , editable: true  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_confirm'), cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("ot" ) , field:"HR_OT_TIME" , editable: true  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_confirm'), cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("nt" ) , field:"HR_NT_TIME" , editable: true  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_confirm'), cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("nt2" ) , field:"HR_NOT1_TIME" , editable: true  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_confirm'), cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("nt3" ) , field:"HR_NOT2_TIME" , editable: true  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_confirm'), cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("total_ot" ) , field:"TOTAL_OT" , editable: false  , type: "number", format:"###,###,###.##", width: 80, group1:this.$t('ot_confirm'), cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("byhand_yn"), field: "HR_BYHAND_YN"	, editable: true, type: "boolean", group1: this.$t("ot_confirm"), cellclassname: () =>{ return 'cellConfirm1310070' }},

                        { title: ("confirm"), field: "CONFIRM", editable: true,  type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstConfirm }, width: 70, cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("confirm_note"), field: "CONFIRM_NOTE", editable: true, type: "", width: 150, cellclassname: () =>{ return 'cellConfirm1310070' }},
                        { title: ("confirm_dt"), field: "CONFIRM_DT", editable: false, type: "", width: 180, cellclassname: () =>{ return 'cellConfirm1310070' }},

                        { title: ("reason")		, field: "REASON"		, editable: false, type: "", width: 250},
                        { title: ("remark")		, field: "REMARK"		, editable: false, type: "", width: 250},

                        { title: ("approve_line" ) , field:"APPROVE_LINE" , editable: false  , type: "html", width: 200, cellsrenderer: this.cellsrenderer},
                    ];
  
                }
            },

            cellClassName  (row, columnfield, value,rowdata) {
                if(rowdata.HOL_TYPE == "HOL") {
                    return "cellHolCar";
                }
                if(rowdata.HOL_TYPE == "SUN") {
                    return "cellSunCar";
                }
                return this.cellClassStatus(rowdata);
            },

            cellsrenderer(row, datafield, value, defaultHtml) {
                let html = `<div class='px-2 py-2'> ${value}</div>`;
                return html;
            },
  
            onSetGrid(col){
                let val = "";
              switch(col) {
                  case "CONFIRM":{
                      val = this.selectedDocStatusSet;
                      break;
                  }
                  case "CONFIRM_NOTE":{
                      val = this.selectedConfirmNote;
                      break;
                  }
              }
  
              this.$refs.idGrid.onSet(col, val);
            },
    
            getParameter() {
                let pa = [
                  this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
                  , this.selectedWg, this.selectedDocStatus, this.selectedDocNo, this.selectedFromDate, this.selectedToDate
                ];
                return pa;
            },
    
            async onSearch(){
              this.dso.para = this.getParameter();
              this.$refs.idGrid.onSearch(this.dso);
            },
    
            async onSave() {
              this.dso.para = this.getParameter();
              this.$refs.idGrid.onSave(this.dso);
            },
        },
    }
    </script>
    <style >
        .cellConfirm1310070 {
            background-color: #fce6ac!important ;
        }
        .cellHolCar{
            background-color: #eb8c34 !important;
        }
        .cellSunCar{
            background-color: #3bb7ff !important;
        }
    </style>