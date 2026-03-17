<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <v-row no-gutters>
            <v-col cols="12" lg="3">
                <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged" class="px-1 py-1"></HROrg>
            </v-col>
            <v-col cols="12" lg="3">
                <v-row no-gutters align="center">
                    <v-col cols="12" lg="6">
                        <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation" :lstData="lstNation" item-text="NAME" item-value="CODE"  class="px-1 py-1"  />
                    </v-col>
                    <v-col cols="12" lg="6" >
                        <BaseSelect colspan="3" :outlined="true" :label="$t('status')" v-model="selectedStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"   class="px-1 py-1" />
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3">
                <v-row no-gutters align="center">
                    <v-col cols="12" lg="6">
                        <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"  class="px-1 py-1" />
                    </v-col>
                    <v-col cols="12" lg="6" >
                        <BaseInput   :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" class="px-1 py-1" ></BaseInput>
                    </v-col>
                </v-row>
            </v-col>

             <v-col cols="12" lg="3">
                <GwFlexBox colspan="3"  class="px-1 py-1" justify="end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                </GwFlexBox>
            </v-col>
        </v-row>
        <v-row no-gutters align="center">
            <v-col cols="12" lg="3">
                <v-row no-gutters>
                    <v-col cols="12" lg="6">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('document_type')" :lstData="lstDocumentTypeSearch" v-model="selectedDocumentType" class="px-1 py-1"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('sign_status')" :lstData="lstDocumentStatusSearch" v-model="selectedDocumentStatus" class="px-1 py-1"></BaseSelect>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="3">
                <v-row no-gutters align="center">
                    <v-col cols="12" lg="6">
                        <BaseDatePicker  v-model="selectedFromDate" outlined  :label="$t('doc_from')" class="px-1 py-1" ></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" >
                        <BaseDatePicker  v-model="selectedToDate" outlined  :label="$t('doc_to')" class="px-1 py-1" ></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="3">
                <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('doc_no')"  v-model="selectedDocNo"  ></BaseInput>
            </v-col>
            <v-col cols="12" lg="3">
                <GwFlexBox colspan="3"  class="py-1" justify="end"  v-show="lstReport.length > 0">
                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="lstReport" v-model="selectedReport" > </BaseSelect>
                    <v-progress-circular  color="blue darken-1"  indeterminate v-if="isPrinting" ></v-progress-circular>
                    <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onSelectDoc" v-bind:disabled.sync="isPrinting" v-show="!isPrinting"/>
                </GwFlexBox>
            </v-col>
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
            :height="limitHeight" :header="header" 
            :editable="true" :id="'idGrid'"   @cellDblClick="cellDblClick"
            :label-right="$t('double_click_to_show_access_event_log')"
        ></BaseGridView>


        <v-dialog v-model="dialogEventLog" max-width="800">
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("event_dialog") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dialogEventLog = false" />
                </v-card-title>
                <v-container fluid>
                    <v-row no-gutters align="center" justify="center">
                        <BaseGridView :headertype="1" ref='idGrid2'  colspan="12"
                            :height="400" :header="header2" 
                            :editable="true" :id="'idGrid2'"  
                        ></BaseGridView>
                    </v-row>
                </v-container>
            </v-card>
        </v-dialog>

        <v-dialog v-model="dialogSelectDoc" max-width="800">
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("select_doc") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dialogSelectDoc = false" />
                </v-card-title>
                <v-container fluid>
                    <v-row no-gutters align="center" justify="center">
                        <GwFlexBox colspan="3"  class="py-1" justify="end"  v-show="lstReport.length > 0">
                            <BaseSelect :outlined="true"  item-value="THR_DOC_COMMITMENT_D_PK" item-text="DOC_NO" :label="$t('doc_list')" :lstData="lstDocDetails" v-model="selectedDocDetail" > </BaseSelect>
                            <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onPrint" v-bind:disabled.sync="isPrinting" v-show="!isPrinting"/>
                        </GwFlexBox>
                    </v-row>
                </v-container>
            </v-card>
        </v-dialog>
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
        lstReport:[{}],
        lstDocumentTypeSearch: [],
        lstDocumentStatusSearch: [],
        lstEventStatus:[],
        lstDocDetails: [],
        

        gridHeight: 0,
        isPrinting:false,
        selectedCompany:null,
        selectedOrg:null,
        selectedNation:null,
        selectedStatus:null,
        selectedEmpType:null,
        searchText:'',
        selectedReport:null,
        selectedDocumentType:null,
        selectedDocumentStatus:null,
        selectedFromDate:null,
        selectedToDate: null,
        selectedDocNo:null,
        dialogEventLog:false,
        dialogSelectDoc:false,
        selectedDocDetail: null,

        dsoSearch:{
            type: 'grid',
            selpro: 'hr_sel_1090030_check_list',
        },

        dsoEvent:{
            type: 'grid',
            selpro: 'hr_pro_1090030_event_list',
        },

        dsoDocDetails:{
            type: 'list',
            selpro: 'hr_sel_1090030_doc_list',
        },


        reportjs: null,
        menu_id: '1090030'
    }),
    watch: {
        
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight / 4 * 3
        },
    },

    async created() {
        this.lstOrg = await this._getOrgByUser(this.user.PK);
        try {
            this.reportjs = require("@/report/10/90/1090030.js");
            this.reportjs = this.reportjs.default;

            this.lstReport = await this.reportjs.getReportList(this)
        } catch(e) {
            console.log(e.message)
        }
    },

    methods: {
        async prepareCommonData(){

            let parentCodes = [
                    "HR0009","HR0022", "HR0017"
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);

                this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];

                this.selectedStatus = 'A';

                let parentCodes2 = ["HR0316", "HR0317", "HR0318"];
                let listCommonCode2 = await this._getCommonCode2( parentCodes2,  this.selectedCompany  );

                this.lstDocumentTypeSearch = [ {CODE: 'ALL', NAME: this.$t("select_all")} ,...listCommonCode2[0]];
                this.lstDocumentStatusSearch = [ {CODE: 'ALL', NAME: this.$t("select_all")} ,...listCommonCode2[2] ];
                this.lstEventStatus = listCommonCode2[2];


            this.header = [
                { title: ("org_nm" ) , field:"ORG_NM" , editable: false  , type: "", fixed: true, width:200, cellClassName: this.cellClassName},
                { title: ("emp_id" ) , field:"EMP_ID" , editable: false  , type: "", fixed: true, cellClassName: this.cellClassName},
                { title: ("full_name") , field:"FULL_NAME" , editable: false  , type: "", fixed: true, width:200, cellClassName: this.cellClassName},
                { title: ("doc_no"), field: "DOC_NO", editable: false, type: "", width:100, cellClassName: this.cellClassName  },
                { title: ("doc_name"), field: "DOC_NAME", editable: false, type: "", width: 100, cellClassName: this.cellClassName  },
                { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstEventStatus}, width:100, cellClassName: this.cellClassName },
                { title: ("view_count"), field: "VIEW_COUNT", editable: false, type: "number", cellClassName: this.cellClassName  },
                { title: ("view_dt"), field: "VIEW_DT", editable: false, type: "", cellClassName: this.cellClassName , width:150 },
                { title: ("sign_dt"), field: "SIGN_DT", editable: false, type: "", cellClassName: this.cellClassName , width:150},
                { title: ("sign_by"), field: "SIGN_BY", editable: false, type: "", cellClassName: this.cellClassName , width:150 },
                { title: ("sign_ip"), field: "SIGN_IP", editable: false, type: "", cellClassName: this.cellClassName , width:150 },


                // { title: ("from_dt"), field: "FROM_DT", editable: false, type: "date", width:100, cellClassName: this.cellClassName  },
                // { title: ("to_dt"), field: "TO_DT", editable: false, type: "date", width:100, cellClassName: this.cellClassName  },
                // { title: ("version"), field: "DOC_VERSION", editable: false, type: "", width:100, cellClassName: this.cellClassName  },
                // { title: ("description"), field: "DESCRIPTION", editable: false, type: "", width:300, cellClassName: this.cellClassName  },
                

                { title: ("_"), field: "THR_DOC_COMMITMENT_M_PK", editable: false, type: "" , visible: false},
                { title: ("_"), field: "THR_DOC_COMMITMENT_D_PK", editable: false, type: "" , visible: false},
                { title: ("_"), field: "THR_DOC_COMMITMENT_SIGN_PK", editable: false, type: "" , visible: false},
                { title: ("_"), field: "THR_EMP_PK", editable: false, type: "" , visible: false},
                { title: ("sign_yn"), field: "SIGN_YN", editable: false, type: "boolean", fixed: true, visible: false   },
            ];

            this.header2 = [
                { title: ("event"), field: "EVENT", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstEventStatus}, width:100 , fixed: true, cellClassName: this.cellClassName2},
                { title: ("access_date"), field: "ACCESS_DT", editable: false, type: "" , width:200, fixed: true , cellClassName: this.cellClassName2},
                { title: ("access_by"), field: "ACCESS_BY", editable: false, type: "" , width:150, cellClassName: this.cellClassName2 },
                { title: ("access_ip"), field: "ACCESS_IP", editable: false, type: "" , width:150, cellClassName: this.cellClassName2 },
                { title: ("other_information"), field: "ACCESS_OS", editable: false, type: "" , width:400 , cellClassName: this.cellClassName2 },
            ];
        },

        cellClassName  (row, columnfield, value,rowdata) {
            if( rowdata.SIGN_YN=="Y" ||rowdata.SIGN_YN == true) {
                return "cell1090030Signed";
            }
            if(rowdata.VIEW_COUNT == 0) {
                return "cell1090030NotRead";
            }
        },

        cellClassName2  (row, columnfield, value,rowdata) {
            if( rowdata.EVENT=="02" ) {
                return "cell1090030EventSigned";
            }
        },

        async orgchanged(org_pk, org){
            if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                this.prepareCommonData();

            }
        },

        async cellDblClick(data) {
            if(data.data) {
                this.dialogEventLog = true;
                await this.wait(100);
                this.dsoEvent.para = [data.data.THR_EMP_PK, data.data.THR_DOC_COMMITMENT_D_PK];
                try {
                    await this.$nextTick(() => {
                        this.$refs.idGrid2.onSearch(this.dsoEvent);
                    })
                }catch{}
                
            }
            
        },

        getParameter() {
            let pa = [
                this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
                , this.selectedDocumentType, this.selectedDocumentStatus, this.selectedFromDate, this.selectedToDate, this.selectedDocNo
            ];
            return pa;
        },

        async onSearch(){
            this.dsoSearch.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dsoSearch);
        },

        async onSelectDoc(){
            this.dsoDocDetails.para = [this.selectedDocumentType, this.selectedDocNo, this.selectedFromDate, this.selectedToDate];
            let _datas = await this._dsoCall(this.dsoDocDetails, 'select', false);
            this.lstDocDetails = [..._datas];

            this.dialogSelectDoc = true;
        },

        async onPrint(){
            this.dialogSelectDoc = false;
            await this.reportjs.print(this, this.selectedReport);
        },
    },
}
</script>
<style>

.cell1090030Signed {
    color: blue;
}

.cell1090030NotRead {
    font-weight: bold !important;
}

.cell1090030EventSigned {
    color: blue;
    font-weight: bold;
}

</style>