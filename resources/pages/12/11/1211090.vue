<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <BaseTabs>
            <BaseTab :name="$t('attendance')">
                <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,82)" :percentHeight="95">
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
                    </GwFlexBox>

                    <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"   />
                    <BaseInput  colspan="6" :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>
                    <v-row no-gutters colspan="3">
                        <v-col cols="12" lg="6" class="pr-1">
                            <BaseDatePicker v-model="selectedFromDate" default outlined :label="$t('from_date')" class="px-0" :clearable="false" ></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="pl-1">
                            <BaseDatePicker v-model="selectedToDate" default outlined :label="$t('to_date')" class="px-0" :clearable="false" ></BaseDatePicker>
                        </v-col>
                    </v-row>

                    <!-- <GwFlexBox colspan="3"  class="py-1" justify="end"  v-show="lstReport.length > 0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="lstReport" v-model="selectedReport" > </BaseSelect>
                        <v-progress-circular  color="blue darken-1"  indeterminate v-if="isPrinting" ></v-progress-circular>
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onProcessConfirm('EXPORT', onPrint)" v-bind:disabled.sync="isPrinting" v-show="!isPrinting"/>
                    </GwFlexBox> -->

                    <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                        :height="gridHeight" :header="header" 
                        :editable="true" :id="'idGrid'"  
                    ></BaseGridView>

                </GwGridLayout>
            </BaseTab>

            <BaseTab :name="$t('absence')">
                <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight2 = _calculateHeight($event,82)" :percentHeight="95">
                    <HROrg colspan="3" :lstData="lstOrg2" v-model="selectedOrg2" @orgchanged="orgchanged2"></HROrg>
                    <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('workgroup')" :lstData="lstWg2" v-model="selectedWg2"> </BaseSelect>
                    <v-row no-gutters colspan="3">
                        <v-col cols="12" lg="6" class="pr-1">
                            <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation2" :lstData="lstNation2" item-text="NAME" item-value="CODE"   />
                        </v-col>
                        <v-col cols="12" lg="6" class="pl-1">
                            <BaseSelect colspan="3" :outlined="true" :label="$t('status')" v-model="selectedStatus2" :lstData="lstStatus2" item-text="NAME" item-value="CODE"   />
                        </v-col>
                    </v-row>
                    
                    <GwFlexBox colspan="3"  class="py-1" justify="end">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch2"/>
                    </GwFlexBox>

                    <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType2" :lstData="lstEmpType2" item-text="NAME" item-value="CODE"   />
                    <BaseInput  colspan="6" :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText2" @keyPressEnter="onSearch2"  ></BaseInput>
                    <v-row no-gutters colspan="3">
                        <v-col cols="12" lg="6" class="pr-1">
                            <BaseDatePicker v-model="selectedFromDate2" default outlined :label="$t('from_date')" class="px-0" :clearable="false" ></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="pl-1">
                            <BaseDatePicker v-model="selectedToDate2" default outlined :label="$t('to_date')" class="px-0" :clearable="false" ></BaseDatePicker>
                        </v-col>
                    </v-row>

                    <!-- <GwFlexBox colspan="3"  class="py-1" justify="end"  v-show="lstReport.length > 0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="lstReport" v-model="selectedReport" > </BaseSelect>
                        <v-progress-circular  color="blue darken-1"  indeterminate v-if="isPrinting" ></v-progress-circular>
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onProcessConfirm('EXPORT', onPrint)" v-bind:disabled.sync="isPrinting" v-show="!isPrinting"/>
                    </GwFlexBox> -->

                    <BaseGridView :headertype="1" ref='idGrid2'  colspan="12"
                        :height="gridHeight2" :header="header2" 
                        :editable="true" :id="'idGrid2'"  
                    ></BaseGridView>

                </GwGridLayout>
            </BaseTab>

        </BaseTabs>

        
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
            header2:[],

            lstOrg:[],
            lstNation:[],
            lstStatus:[],
            lstEmpType:[],
            lstWg: [],
            lstReport:[{}],

            lstOrg2:[],
            lstNation2:[],
            lstStatus2:[],
            lstEmpType2:[],
            lstWg2: [],
            lstReport2:[{}],
            

            gridHeight: 0,
            gridHeight2: 0,
            isPrinting:false,
            selectedCompany:null,
            selectedOrg:null,
            selectedNation:null,
            selectedStatus:null,
            selectedEmpType:null,
            searchText:'',
            selectedWg:null,
            selectedFromDate: null,
            selectedToDate: null,
            selectedReport:null,

            selectedCompany2:null,
            selectedOrg2:null,
            selectedNation2:null,
            selectedStatus2:null,
            selectedEmpType2:null,
            searchText2:'',
            selectedWg2:null,
            selectedFromDate2: null,
            selectedToDate2: null,
            selectedReport2:null,


            dsoAttendanceLog: {
                type: 'grid',
                selpro: 'hr_sel_1211090_attendance_log',
            },

            dsoAbsenceLog: {
                type: 'grid',
                selpro: 'hr_sel_1211090_absence_log',
            },

        }),
        watch: {
            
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
            this.lstOrg2 = await this._getOrgByUser(this.user.PK);
            this.prepareCommonData();
        },
    
        methods: {
            async prepareCommonData(){
                
            },

            async orgchanged(org_pk, org){
                if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    let parentCodes = [
                        "HR0009","HR0022", "HR0017"
                    ] ;
                    let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);

                    this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                    this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                    this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];
                    try {this.lstWg = [{ PK:'ALL', TEXT:this.$t("select_all") }, ...(await this._getWorkGroup(this.selectedCompany))];} catch{}
                    

                    this.selectedStatus = 'A';

                    this.header = [
                        { title: ("org_nm" )     , field:"ORG_NM"        , editable: false  , type: "", width:200, fixed: true},
                        { title: ("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "", fixed: true},
                        { title: ("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200, fixed: true},
                        
                        { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date", fixed: true },
                        { title: ("mod_by" )         , field:"MOD_BY"            , editable: false  , type: ""},
                        { title: ("mod_dt" )         , field:"MOD_DT"            , editable: false  , type: "", width:200},

                        { title: ("work_shift"), field: "OLD_THR_WS_PK", editable: false, type: "", width: 100, group1: this.$t('old_data'), cellclassname: this.cellClassName  },
                        { title: ("date_in"), field: "OLD_DATE_IN", editable: false, type: "date", width: 100, group1: this.$t('old_data'), cellclassname: this.cellClassName   },
                        { title: ("in_time"), field: "OLD_TIME_IN", editable: false, type: "time", width: 100, group1: this.$t('old_data'), cellclassname: this.cellClassName  },
                        { title: ("date_out"), field: "OLD_DATE_OUT", editable: false, type: "date", width: 100, group1: this.$t('old_data') , cellclassname: this.cellClassName },
                        { title: ("out_time"), field: "OLD_TIME_OUT", editable: false, type: "time", width: 100, group1: this.$t('old_data'), cellclassname: this.cellClassName  },
                        { title: ("wt"), field: "OLD_WT", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('old_data'), cellclassname: this.cellClassName  },
                        { title: ("ot"), field: "OLD_OT", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('old_data'), cellclassname: this.cellClassName   },
                        { title: ("nt"), field: "OLD_NT", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('old_data'), cellclassname: this.cellClassName   },
                        { title: ("nt2"), field: "OLD_NOT1", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('old_data'), cellclassname: this.cellClassName  },
                        { title: ("nt3"), field: "OLD_NOT2", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('old_data') , cellclassname: this.cellClassName  },

                        { title: ("work_shift"), field: "THR_WS_PK", editable: false, type: "", width: 100, group1: this.$t('update_data') , cellclassname: this.cellClassName },
                        { title: ("date_in"), field: "DATE_IN", editable: false, type: "date", width: 100, group1: this.$t('update_data') , cellclassname: this.cellClassName },
                        { title: ("in_time"), field: "TIME_IN", editable: false, type: "time", width: 100, group1: this.$t('update_data') , cellclassname: this.cellClassName},
                        { title: ("date_out"), field: "DATE_OUT", editable: false, type: "date", width: 100, group1: this.$t('update_data') , cellclassname: this.cellClassName},
                        { title: ("out_time"), field: "TIME_OUT", editable: false, type: "time", width: 100, group1: this.$t('update_data') , cellclassname: this.cellClassName},
                        { title: ("wt"), field: "WT", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('update_data') , cellclassname: this.cellClassName},
                        { title: ("ot"), field: "OT", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('update_data')  , cellclassname: this.cellClassName},
                        { title: ("nt"), field: "NT", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('update_data') , cellclassname: this.cellClassName },
                        { title: ("nt2"), field: "NOT1", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('update_data'), cellclassname: this.cellClassName },
                        { title: ("nt3"), field: "NOT2", editable: false, type: "number", width: 50, format: "###,###,###.##", group1: this.$t('update_data') , cellclassname: this.cellClassName },
                    ];
                }
            },

            async orgchanged2(org_pk, org){
                if( this.selectedCompany2 != org["TCO_COMPANY_PK"] ) {
                    this.selectedCompany2 = org["TCO_COMPANY_PK"];

                    let parentCodes = [
                        "HR0009","HR0022", "HR0017"
                    ] ;
                    let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany2);

                    this.lstNation2 = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                    this.lstStatus2 = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                    this.lstEmpType2 =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];
                    try {this.lstWg2 = [{ PK:'ALL', TEXT:this.$t("select_all") }, ...(await this._getWorkGroup(this.selectedCompany2))];} catch{}
                    
                    let absList = await this._getCommonCode('HR0003', this.selectedCompany2);

                    this.selectedStatus2 = 'A';

                    this.header2 = [
                        { title: ("org_nm" )     , field:"ORG_NM"        , editable: false  , type: "", width:200, fixed: true},
                        { title: ("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "", fixed: true},
                        { title: ("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200, fixed: true},
                        
                        { title: ("absence_dt"), field: "ABSENCE_DT", editable: false, type: "date", fixed: true },
                        { title: ("mod_by" )         , field:"MOD_BY"            , editable: false  , type: ""},
                        { title: ("mod_dt" )         , field:"MOD_DT"            , editable: false  , type: "", width:200},

                        { title: ("absence_type"), field: "OLD_ABSENCE_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: absList } , width: 200, group1: this.$t('old_data'), cellclassname: this.cellClassName  },
                        { title: ("absence_time"), field: "OLD_ABSENCE_TIME", editable: false, type: "number", format: "###,###,###.##", width: 100, group1: this.$t('old_data'), cellclassname: this.cellClassName   },

                        { title: ("absence_type"), field: "ABSENCE_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: absList } , width: 200, group1: this.$t('update_data'), cellclassname: this.cellClassName  },
                        { title: ("absence_time"), field: "ABSENCE_TIME", editable: false, type: "number", format: "###,###,###.##", width: 100, group1: this.$t('update_data'), cellclassname: this.cellClassName   },
                    ];
                }
            },

            cellClassName(row, columnfield, value, rowdata) {
                //cellModify1211090
                try 
                {
                    if(  columnfield.startsWith("OLD") && rowdata[columnfield] != rowdata[columnfield.replace("OLD_","")]    ) {
                        return "cellModify1211090";
                    }

                    if( !columnfield.startsWith("OLD") && rowdata[columnfield] != rowdata["OLD_"+columnfield] ) {
                        return "cellModify1211090";
                    }
                }
                catch(e){ console.log(e.message)}
                return this.cellClassStatus(rowdata);
            },
    
            getParameter() {
                let pa = [
                    this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
                    , this.selectedWg, this.selectedFromDate, this.selectedToDate
                ];
                return pa;
            },

            getParameter2() {
                let pa = [
                    this.selectedOrg2, this.selectedNation2, this.selectedStatus2, this.selectedEmpType2, this.searchText2
                    , this.selectedWg2, this.selectedFromDate2, this.selectedToDate2
                ];
                return pa;
            },
    
            async onSearch(){
                this.dsoAttendanceLog.para = this.getParameter();
                this.$refs.idGrid.onSearch(this.dsoAttendanceLog);
            },

            async onSearch2(){
                this.dsoAbsenceLog.para = this.getParameter2();
                this.$refs.idGrid2.onSearch(this.dsoAbsenceLog);
            },
    

            async onPrint(){},
        },
    }
    </script>
    <style>
        .cellModify1211090 {
            background-color: #eb8c34 !important;
        }
    </style>