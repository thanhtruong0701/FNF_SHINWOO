<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,75)">
            <!-- row 1 -->
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1"> </BaseSelect>
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedEvaPeriod" class="px-1"> </BaseSelect>
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_group')" :lstData="lstEvaGroup" v-model="selectedEvaGroup" class="px-1"> </BaseSelect>

            <GwFlexBox colspan="3" class="px-1" justify="end" :noWrap="true">
                <BaseButton btn_type="default" icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing" @onclick="onProcessConfirm('CONFIRM', onConfirm, $t('do_you_want_confirm_selected_row'))" />
                <BaseButton btn_type="default" icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onProcessConfirm('CANCEL', onCancel, $t('do_you_want_cancel_selected_row'))"/>

                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd"/>
                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete)"/>
            </GwFlexBox>


            <!-- row 2 -->

            <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged" class="px-1"></HROrg>
            <GwFlexBox colspan="3" class="px-1" justify="end" :noWrap="true">
                <BaseSelect :outlined="true" :label="$t('nation')" v-model="selectedNation" :lstData="lstNation" item-text="NAME" item-value="CODE"  class="px-1" />
                <BaseSelect :outlined="true" :label="$t('status')" v-model="selectedStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"  class="px-1" />
            </GwFlexBox>

            
           
            <GwFlexBox colspan="3"  justify="end" :noWrap="true">
                <v-sheet class="mx-1" width="50%">
                    <BaseDatePicker null outlined :label="$t('join_dt_from')" v-model="selectedJoinFrom" />
                </v-sheet>
                <v-sheet class="mx-1" width="50%">
                    <BaseDatePicker null outlined :label="$t('join_dt_to')" v-model="selectedJoinTo" />
                </v-sheet>
            </GwFlexBox>

            <GwFlexBox colspan="3"  justify="end" :noWrap="true">
                <v-sheet class="mx-1" width="50%">
                    <BaseDatePicker null outlined :label="$t('maternity_dt_from')" v-model="selectedMaternityFrom" />
                </v-sheet>
                <v-sheet class="mx-1" width="50%">
                    <BaseDatePicker null outlined :label="$t('maternity_dt_to')" v-model="selectedMaternityTo" />
                </v-sheet>
            </GwFlexBox>

            <!-- row 3 -->
            <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"  class="px-1" />
            <BaseInput  colspan="3" :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" class="px-1" ></BaseInput>

            <GwFlexBox colspan="3" class="px-1" justify="end" :noWrap="true">
                <BaseSelect :outlined="true" :label="$t('option')" v-model="selectedOption" :lstData="lstOption" item-text="NAME" item-value="CODE"  class="px-1" />
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('special_case')" :lstData="lstSpecialCase" v-model="selectedSpecialCase" class="px-1"> </BaseSelect>
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onsetSpecialCase" v-bind:disabled.sync="isProcessing" />
            </GwFlexBox>


            <GwFlexBox colspan="3" class="px-1" justify="end" :noWrap="true">
                <BaseSelect :outlined="true" item-value="PK" item-text="NAME" :label="$t('set_eva_group')" :lstData="lstEvaGroupSet" v-model="selectedEvaGroupSet" class="px-1"> </BaseSelect>
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onsetEvaGroup" v-bind:disabled.sync="isProcessing" />
            </GwFlexBox>


            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'"  
            ></BaseGridView>

        </GwGridLayout>

        <employee-dialog ref="employeeDialog" @callBack="onAddCallBack" :selectionmode="'checkbox'" :selectedEvaPeriod="selectedEvaPeriod" :pks="pks"></employee-dialog>
    </v-container>  
</template>


<script>
import EmployeeDialog from '@/components/part/10/50/1050060_eva_employee.vue';
import HROrg from '@/components/part/10/controls/hr_organization.vue';
export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        'employee-dialog' :EmployeeDialog ,
        HROrg,
    },


    data: () => ({
        companyList:[],
        header:[],
        lstOrg:[],
        lstNation:[],
        lstStatus:[],
        lstEmpType:[],
        lstReport:[{}],
        lstEvaPeriod: [],
        lstEvaGroup: [],
        lstEvaGroupSet:[],
        lstOption:[],
        lstSpecialCase:[],


        gridHeight: 0,
        isPrinting:false,
        selectedCompany:null,
        selectedOrg:null,
        selectedNation:null,
        selectedStatus:null,
        selectedEmpType:null,
        searchText:'',
        selectedReport:null,
        selectedEvaPeriod:null,
        selectedEvaGroup: null,
        selectedEvaGroupSet:null,
        selectedConfirmSet: 'Y',
        selectedOption: null,
        selectedSpecialCase:null,
        selectedJoinFrom: null,
        selectedJoinTo: null,
        selectedMaternityFrom:null,
        selectedMaternityTo:null,

        maxManagerLine:2,
        comfirmerLine:99,
        pks:[],

        dsoGetEvaPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050020_get_eva_period',
        },

        dsoGetEvaGroup: {
            type: 'grid',
            selpro: 'hr_sel_1050030_get_eva_group',
        },

        dsoGetEmpInfo: {
            type: 'grid',
            selpro: 'hr_sel_1050060_get_emp_eva',
        },

        dso: {
            type: 'grid',
            selpro: 'hr_sel_1050060_emp_eva_mng',
            updpro: 'hr_upd_1050060_emp_eva_mng',
            elname: [
                "_rowstatus", "PK", "THR_EMP_PK", "THR_EVA_MASTER_PK", "THR_EVA_GROUP_PK", "SPECIAL_CASE", "REMARK"
            ],
            requirecol: [
                "THR_EVA_GROUP_PK"
            ]

        }, 

        dsoConfirmYN: {
            type: 'grid',
            selpro: 'hr_sel_1050060_emp_eva_mng',
            updpro: 'hr_upd_1050060_emp_eva_confirm',
            elname: [
                "PK", "THR_EVA_MASTER_PK", "THR_EMP_PK", "CONFIRM_YN"
            ]
        }
    }),
    watch: {
        selectedCompany: function (value) {
            if (value) {
                this.getEvaPeriod();
            }
        },

        selectedEvaPeriod: function (value) {
            if (value) {
                this.getEvaGroup(value, "lstEvaGroup");
                this.getEvaGroup(value, "lstEvaGroupSet");
                this.createHeader();
               try { this.$refs.idGrid.Clear(); } catch{}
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
        this.ynList = [  
            { CODE: 'Y', NAME: this.$t('yes') },
            { CODE: 'N', NAME: this.$t('no') },
        ];

        this.lstOrg = await this._getOrgByUser(this.user.PK);

        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){
            this.lstOption=[
                {CODE:'ALL', NAME: this.$t('select_all') } ,
                {CODE:'SKIP_ALL', NAME:  this.$t('skip_all') } ,
                {CODE:'SKIP_01', NAME:  this.$t('skip_1st') } ,
                {CODE:'SKIP_02', NAME:  this.$t('skip_2nd') } ,
                {CODE:'SKIP_03', NAME:  this.$t('skip_3rd') } ,
                {CODE:'SKIP_04', NAME:  this.$t('skip_4th') } ,
                {CODE:'SKIP_05', NAME:  this.$t('skip_5th') } ,
            ];
        },

        async createHeader() {
            this.lstSpecialCase = await this._getCommonCode( "HR0248",  this.selectedCompany);
            let lstSpecialCaseGrid = [...this.lstSpecialCase];

            this.lstSpecialCase = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...this.lstSpecialCase];

            let evaPeriod = this.lstEvaPeriod.find(q => q.PK == this.selectedEvaPeriod);
            let company = this.companyList.find(q => q.PK = this.selectedCompany);
            this.maxManagerLine = 2;
            this.comfirmerLine = 99;
            if(evaPeriod) {
                this.maxManagerLine = evaPeriod.NUM_OF_MANAGER;
                if(company["PARTNER_ID"] == "ABC") {
                    this.maxManagerLine = this.maxManagerLine +1; //confirmer xem nhu manager
                    this.comfirmerLine = this.maxManagerLine;
                }
            }

            this.dsoGetEvaGroup.para = [this.selectedEvaPeriod];
            let evaGroup = await this._dsoCall( this.dsoGetEvaGroup, 'select', false);

            if(! (evaGroup && evaGroup.length > 0)  ) {
                evaGroup = [  ];
            }

            this.header = [
                { title: ("organization"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, width:200, fixed:true, cellclassname: this.cellClassName  },
                { title: ("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "", fixed: true, cellclassname: this.cellClassName},
                { title: ("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200, fixed:true},

                { title: ("pos_type")       , field:"POS_TYPE"         , editable: false  , type: ""},
                { title: ("join_dt")       , field:"JOIN_DT"         , editable: false  , type: "date"},
                { title: ("left_dt")       , field:"LEFT_DT"         , editable: false  , type: "date"},
                { title: ("appoint_date")       , field:"APPOINT_DATE"         , editable: false  , type: "date"},
                //{ title: ("current_grade")       , field:"CURRENT_GRADE"         , editable: false  , type: ""},
                { title: ("no_of_working_dt")       , field:"APPOINT_DAYS"         , editable: false  , type: ""},


                //{ title: ("eva_group")      , field: "EVA_GROUP_NM", editable: false, type: ""},
                { title: ("special_case" )     , field:"SPECIAL_CASE" , editable: true  , datasource: { KEY: 'CODE', VALUE: 'NAME', data: lstSpecialCaseGrid }, width:100 },
                { title: ("eva_group" )     , field:"THR_EVA_GROUP_PK" , editable: true  , datasource: { KEY: 'PK', VALUE: 'NAME', data: evaGroup }, width:200 },

                { title: 1 == this.comfirmerLine ? "confirmer" : ("manager_l1")       , field:"MANAGER_L1"         , editable: false  , type: "", width:200, visible: 1<=this.maxManagerLine ? true: false},
                { title: 2 == this.comfirmerLine ? "confirmer" : ("manager_l2")       , field:"MANAGER_L2"         , editable: false  , type: "", width:200, visible: 2<=this.maxManagerLine ? true: false},
                { title: 3 == this.comfirmerLine ? "confirmer" : ("manager_l3")       , field:"MANAGER_L3"         , editable: false  , type: "", width:200, visible: 3<=this.maxManagerLine ? true: false},
                { title: 4 == this.comfirmerLine ? "confirmer" : ("manager_l4")       , field:"MANAGER_L4"         , editable: false  , type: "", width:200, visible: 4<=this.maxManagerLine ? true: false},
                { title: 5 == this.comfirmerLine ? "confirmer" : ("manager_l5")       , field:"MANAGER_L5"         , editable: false  , type: "", width:200, visible: 5<=this.maxManagerLine ? true: false},
                { title: ("remark")       , field:"REMARK"         , editable: true  , type: "", width:200},
                { title: ("confirm_yn")       , field:"CONFIRM_YN"         , editable: true  , type: "boolean", cellclassname: this.cellClassName},

                { title: ("PK")                 , field:"PK"         , editable: false  , type: "", visible: false},
                { title: ("THR_EVA_MASTER_PK")          , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
                { title: ("THR_EMP_PK")          , field:"THR_EMP_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L1_PK")       , field:"MANAGER_L1_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L2_PK")       , field:"MANAGER_L2_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L3_PK")       , field:"MANAGER_L3_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L4_PK")       , field:"MANAGER_L4_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L5_PK")       , field:"MANAGER_L5_PK"         , editable: false  , type: "", visible: false},
            ];
        },

        cellClassName(row, columnfield, value, rowdata) {
            if (rowdata.CONFIRM_YN == "Y"||rowdata.CONFIRM_YN == true) {
                return "cellConfirm1050060";
            }
            return this.cellClassStatus(rowdata);
        },

        async orgchanged(org_pk, org){
            if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                this.companyList = await this._getCompanyByUser(this.user.PK);

                this.selectedCompany = org["TCO_COMPANY_PK"];
                let parentCodes = [
                    "HR0009","HR0022", "HR0017"
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);

                this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];

                this.selectedStatus = 'A';

            }
        },

        async getEvaPeriod() {
            this.dsoGetEvaPeriod.para =  [this.selectedCompany]
            const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
            if(result) {
                this.lstEvaPeriod = [...result];
                try { this.selectedEvaPeriod = result[0].PK; } catch{}
                this.createHeader() ;
            }
        },

        async getEvaGroup(eva_period, lstObj) {
            this.dsoGetEvaGroup.para = [eva_period];

            const result = await this._dsoCall( this.dsoGetEvaGroup, 'select', false);
            if(result) {
                this[lstObj] = [...result];
                if(lstObj == "lstEvaGroup") {
                    this[lstObj].unshift({PK: "ALL", NAME: this.$t('select_all') });
                } else {
                    try { this.selectedEvaGroupSet = result[0].PK; } catch{}
                }
            }
        },

        onsetEvaGroup(){
            this.$refs.idGrid.onSet("THR_EVA_GROUP_PK", this.selectedEvaGroupSet);
        },

        onsetSpecialCase(){
            if(this.selectedSpecialCase == 'ALL') {
                this.showNotification("warning", `${this.$t("can_not_set_select_all")} `, '');
                return;
            }

            this.$refs.idGrid.onSet("SPECIAL_CASE", this.selectedSpecialCase);
        },

        async onAdd(){
            let datas = this.$refs.idGrid.getData();
            this.pks = datas.map(q=> {return q.THR_EMP_PK});
            this.$refs.employeeDialog.dialogIsShow = true;
        },

        async onAddCallBack(data){
            let _pks = data.join(',');

            this.dsoGetEmpInfo.para= [this.selectedEvaPeriod, _pks];
            const result = await this._dsoCall( this.dsoGetEmpInfo, 'select', false);
            if(result && result.length > 0) {
                this.$refs.idGrid.onAdds(result, true);
                this.$refs.idGrid.onSetAll("THR_EVA_MASTER_PK", this.selectedEvaPeriod, false);
            }
        },

        getParameter() {
            let pa = [
                this.selectedEvaPeriod, this.selectedEvaGroup,
                this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText, this.selectedOption, this.selectedSpecialCase
                , this.selectedJoinFrom, this.selectedJoinTo, this.selectedMaternityFrom, this.selectedMaternityTo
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

        async onDelete(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onDelete(this.dso);
        },

        async onConfirm() {
            this.dsoConfirmYN.para = this.getParameter();
            this.$refs.idGrid.onSet("CONFIRM_YN", 'Y');
            this.$refs.idGrid.onSave(this.dsoConfirmYN);
        },

        async onCancel(){
            this.dsoConfirmYN.para = this.getParameter();
            this.$refs.idGrid.onSet("CONFIRM_YN", 'N');
            this.$refs.idGrid.onSave(this.dsoConfirmYN);
        },

        async onPrint(){},
    },
}
</script>
<style>
    .cellConfirm1050060 {
        background-color: #FFCC80 !important;
    }
</style>