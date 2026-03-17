<template>
    <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,80)">
        <!-- row 1 -->
        <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1"> </BaseSelect>
        <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedEvaPeriod" class="px-1 "> </BaseSelect>
        <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_group')" :lstData="lstEvaGroup" v-model="selectedEvaGroup" class="px-1"> </BaseSelect>
        <GwFlexBox colspan="3"  justify="end" class="px-1 ">
            <BaseButton btn_type="default" :btn_text="$t('confirm')" :disabled="isProcessing" icon_type="confirm"  @onclick="confirmAction = 'Y'; onProcessConfirm('CONFIRM', onConfirm, $t('do_you_want_confirm_selected_row'))"/>
            <BaseButton btn_type="default" :btn_text="$t('cancel')" :disabled="isProcessing" icon_type="cancel"  @onclick="confirmAction = 'N'; onProcessConfirm('CANCEL', onConfirm, $t('do_you_want_cancel_selected_row'))"/>

            <v-spacer></v-spacer>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
        </GwFlexBox>

        <!-- row 2 -->
        <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged" class="px-1 "></HROrg>
        <GwFlexBox colspan="3"  justify="end" :noWrap="true">
            <BaseSelect :outlined="true" :label="$t('nation')" v-model="selectedNation" :lstData="lstNation" item-text="NAME" item-value="CODE"    class="px-1 "/>
            <BaseSelect :outlined="true" :label="$t('status')" v-model="selectedStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"    class="px-1 "/>
        </GwFlexBox>

        <GwFlexBox colspan="3"  justify="end" :noWrap="true">
            <v-sheet class="mx-1" width="50%">
                <BaseDatePicker null outlined :label="$t('join_dt_from')" v-model="selectedJoinFrom" />
            </v-sheet>
            <v-sheet class="mx-1" width="50%">
                <BaseDatePicker null outlined :label="$t('join_dt_to')" v-model="selectedJoinTo" />
            </v-sheet>
        </GwFlexBox>
        <GwFlexBox colspan="3"  justify="space-between"  >
            <v-radio-group v-model="selectedType" class="px-1 " row dense hide-details="" justify="space-between">
                <v-radio :label="$t('manager_mapped')" value="01" color="blue" ></v-radio>
                <v-radio :label="$t('manager_not_mapped')" value="02" color="blue" ></v-radio>
            </v-radio-group>
        </GwFlexBox>
        
        <!-- row3 -->
        <GwFlexBox colspan="3"  justify="end"  :noWrap="true">
            <BaseSelect :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"    class="px-1 "/>
            <BaseSelect :outlined="true" :label="$t('pos_type')" v-model="selectedPosType" :lstData="lstPosType" item-text="NAME" item-value="CODE"    class="px-1 "/>
        </GwFlexBox>
        <BaseInput  colspan="6" :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"   class="px-1 " ></BaseInput>
        <GwFlexBox colspan="3"  justify="end"  :noWrap="true">
            <BaseButton btn_type="default" icon_type="hide_set" :btn_text="$t('hide_set_manager')" v-if="show_set_yn" mdi-icon="mdi-backburger" @onclick="(show_set_yn = !show_set_yn)" />
            <BaseButton btn_type="default" icon_type="show_set" :btn_text="$t('show_set_manager')"   v-else mdi-icon="mdi-forwardburger" @onclick="(show_set_yn = !show_set_yn)" />
        </GwFlexBox>

        <!-- row4 -->
        <GwFlexBox colspan="3"  class="" justify="space-between" :noWrap="true" v-for="i in maxManagerLine" :key="'flex'+i" :visible="show_set_yn">
            <BaseInput :outlined="true" :clearable="false"  
                :label=" i==comfirmerLine  ? $t('confirmer') : $t(`manager_l${i}`)" 
                :value="setManager[i] ?  setManager[i].NAME : ''" class="px-1 " readonly style="width:90%"
                @click='openManagerPopup(i)'
            ></BaseInput>
            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSetManager(i)" v-bind:disabled.sync="isProcessing" />
        </GwFlexBox>

        <GwFlexBox colspan="3"  class="" justify="space-between" :noWrap="true" :visible="show_set_yn">
            <BaseInput :outlined="true" :clearable="false"  :label="'remark'"  v-model="remarkSet" style="width:90%"  ></BaseInput>
            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSetRemark" v-bind:disabled.sync="isProcessing" />
        </GwFlexBox>
<!-- 
        <GwFlexBox colspan="2"  class="" justify="end" :noWrap="true">
            <BaseSelect :outlined="true" :label="$t('confirm_yn')" v-model="selectedConfirmSet" :lstData="ynList" item-text="NAME" item-value="CODE"    class="px-1 "/>
            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSetConfirm" v-bind:disabled.sync="isProcessing" />
        </GwFlexBox> -->

        <BaseGridView :headertype="1" ref='idGrid'  colspan="12" 
            :height="gridHeight" :header="header" 
            :editable="true" :id="'idGrid'"  
            @cellDblClick="cellDblClick"
            :autocheckbox="false"
        ></BaseGridView>
        <employee-dialog ref="employeeDialog" @callBack="onAdd" :selectionmode="'singlerow'"></employee-dialog>
        <employee-dialog ref="employeeDialog2" @callBack="onSelectManager" :selectionmode="'singlerow'"></employee-dialog>
    </GwGridLayout>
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
        companyList:[],
        header:[],
        lstOrg:[],
        lstOrgSet:[],
        lstNation:[],
        lstStatus:[],
        lstEmpType:[],
        lstPosType:[],
        lstReport:[{}],
        lstEvaPeriod: [],
        lstEvaGroup: [],
        lstEvaGroupGrid:[],

        gridHeight: 0,
        isPrinting:false,
        show_set_yn:false,
        selectedCompany:null,
        selectedOrg:null,
        selectedNation:null,
        selectedStatus:null,
        selectedEmpType:null,
        searchText:'',
        selectedReport:null,
        selectedEvaPeriod:null,
        selectedEvaGroup: null,
        selectedType:'01',
        selectedConfirmSet:null,
        selectedPosType: null,
        selectedJoinFrom: null,
        selectedJoinTo: null,
        remarkSet:null,
        rowClick:null,
        colClick: null,
        maxManagerLine:2,
        comfirmerLine:99,
        confirmAction:null,

        setManagerClickIdx:null,
        setManager:[
            {NAME:'', PK:null}
            , {NAME:'', PK:null}
            , {NAME:'', PK:null}
            , {NAME:'', PK:null}
            , {NAME:'', PK:null}
        ] ,


        dsoGetEvaPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050020_get_eva_period',
        },

        dsoGetEvaGroup: {
            type: 'grid',
            selpro: 'hr_sel_1050030_get_eva_group',
        },

        dsoManagerConfirm: {
            type: 'grid',
            selpro: 'hr_pro_1050050_manager_confirm',//pro tranh cache
            updpro: 'hr_upd_1050050_manager_confirm',
            elname:[
                "_rowstatus","THR_EVA_MASTER_PK" , "PK", "THR_EMP_PK", "SELF_EVA_YN", "MANAGER_L1_PK", "MANAGER_L2_PK", "MANAGER_L3_PK", "MANAGER_L4_PK", "MANAGER_L5_PK", "REMARK", "CONFIRM_HR_STATUS"
                , 'L1_EVA_YN', 'L2_EVA_YN', 'L3_EVA_YN', 'L4_EVA_YN', 'L5_EVA_YN'
            ],
        },

        dsoGetEmployeeInfo: {
            type: 'process',
            updpro: 'hr_pro_1050050_get_emp',
        },

        dsoConfirm: {
            type: 'grid',
            selpro: 'hr_pro_1050050_manager_confirm',//pro tranh cache
            updpro: 'hr_pro_1050050_hr_confirm',
            elname:[
                    "THR_EVA_MASTER_PK" , "PK", "CONFIRM_HR_STATUS"
            ]
        },
    }),
    watch: {
        selectedCompany: function (value) {
            if (value) {
                this.prepareCommonData();
                this.getEvaPeriod();
            }
        },

        selectedEvaPeriod: function (value) {
            if (value) {
                this.getEvaGroup(value, "lstEvaGroup");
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

        this.companyList = await this._getCompany();
        this.lstOrg = await this._getOrgByUser(this.user.PK);
        this.lstOrgSet = [...this.lstOrg];
        
    },

    methods: {
        async prepareCommonData(){
            let parentCodes = [
                "HR0009","HR0022", "HR0017", 'HR0008'
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);

            this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
            this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
            this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];
            this.lstPosType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[3], ];

            this.selectedStatus = 'A';
        },

        async orgchanged(org_pk, org){
            if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany = org["TCO_COMPANY_PK"];
            }
        },

        createHeader() {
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

            this.header = [
                { title: ("period"), field: "THR_EVA_MASTER_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstEvaPeriod }, width:200, fixed:true, cellclassname: this.cellClassName },
                { title: ("organization"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrgSet }, width:200, fixed:true, cellclassname: this.cellClassName  },
                { title: ("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "", fixed:true , cellclassname: this.cellClassName},
                { title: ("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200, fixed:true},
                { title: ("pos_type")       , field:"POS_TYPE"         , editable: false  , type: "", width:200},
                { title: ("eva_group" )     , field:"THR_EVA_GROUP_PK" , editable: false  , datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstEvaGroupGrid }, width:200 },
                { title: ("self_eva_yn")       , field:"SELF_EVA_YN"         , editable: true  , type: "boolean"},
                
                { title: 'name'       , field:"MANAGER_L1"         , editable: false  , type: "", width:200, visible: 1<=this.maxManagerLine ? true: false, group1:this.$t(1 == this.comfirmerLine ? "confirmer" : ("manager_l1")) },
                { title: 'eva_yn'       , field:"L1_EVA_YN"         , editable: true  , type: "boolean", width:100, visible: 1<=this.maxManagerLine ? true: false, group1:this.$t(1 == this.comfirmerLine ? "confirmer" : ("manager_l1")) },

                { title: 'name'       , field:"MANAGER_L2"         , editable: false  , type: "", width:200, visible: 2<=this.maxManagerLine ? true: false, group1:this.$t(2 == this.comfirmerLine ? "confirmer" : ("manager_l2")) },
                { title: 'eva_yn'       , field:"L2_EVA_YN"         , editable: true  , type: "boolean", width:100, visible: 2<=this.maxManagerLine ? true: false, group1:this.$t(2 == this.comfirmerLine ? "confirmer" : ("manager_l2")) },

                { title: 'name'       , field:"MANAGER_L3"         , editable: false  , type: "", width:200, visible: 3<=this.maxManagerLine ? true: false, group1:this.$t(3 == this.comfirmerLine ? "confirmer" : ("manager_l3")) },
                { title: 'eva_yn'       , field:"L3_EVA_YN"         , editable: true  , type: "boolean", width:100, visible: 3<=this.maxManagerLine ? true: false, group1:this.$t(3 == this.comfirmerLine ? "confirmer" : ("manager_l3")) },

                { title: 'name'       , field:"MANAGER_L4"         , editable: false  , type: "", width:200, visible: 4<=this.maxManagerLine ? true: false, group1:this.$t(4 == this.comfirmerLine ? "confirmer" : ("manager_l4")) },
                { title: 'eva_yn'       , field:"L4_EVA_YN"         , editable: true  , type: "boolean", width:100, visible: 4<=this.maxManagerLine ? true: false, group1:this.$t(4 == this.comfirmerLine ? "confirmer" : ("manager_l4")) },

                { title: 'name'       , field:"MANAGER_L5"         , editable: false  , type: "", width:200, visible: 5<=this.maxManagerLine ? true: false, group1:this.$t(5 == this.comfirmerLine ? "confirmer" : ("manager_l5")) },
                { title: 'eva_yn'       , field:"L5_EVA_YN"         , editable: true  , type: "boolean", width:100, visible: 5<=this.maxManagerLine ? true: false, group1:this.$t(5 == this.comfirmerLine ? "confirmer" : ("manager_l5")) },

                { title: ("remark")       , field:"REMARK"         , editable: true  , type: "", width:200},
                { title: ("confirm_yn")       , field:"CONFIRM_HR_STATUS"         , editable: true  , type: "boolean", cellclassname: this.cellClassName},

                { title: ("THR_EMP_PK")          , field:"THR_EMP_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L1_PK")       , field:"MANAGER_L1_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L2_PK")       , field:"MANAGER_L2_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L3_PK")       , field:"MANAGER_L3_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L4_PK")       , field:"MANAGER_L4_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_L5_PK")       , field:"MANAGER_L5_PK"         , editable: false  , type: "", visible: false},
            ];
        },

        cellClassName(row, columnfield, value, rowdata) {
            if (rowdata.CONFIRM_HR_STATUS == "Y"||rowdata.CONFIRM_HR_STATUS == true) {
                return "cellConfirm1050050";
            }
            return this.cellClassStatus(rowdata);
        },

        async getEvaPeriod() {
            this.dsoGetEvaPeriod.para =  [this.selectedCompany]
            
            const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
            if(result) {
                this.lstEvaPeriod = result;
                try { this.selectedEvaPeriod = result[0].PK; } catch{}
            }

        },

        async getEvaGroup(eva_period, lstObj) {
            this.dsoGetEvaGroup.para = [eva_period];

            const result = await this._dsoCall( this.dsoGetEvaGroup, 'select', false);
            if(result) {
                this[lstObj] = [...result];
                this.lstEvaGroupGrid = [...result]
                if(lstObj == "lstEvaGroup") {
                    this[lstObj].unshift({PK: "NONE", NAME: this.$t('not_mapped') });
                    this[lstObj].unshift({PK: "ALL", NAME: this.$t('select_all') });
                } 
            }

            this.createHeader() ;
        },

        openManagerPopup(idx) {
            this.setManagerClickIdx = idx;
            this.$refs.employeeDialog2.dialogIsShow = true;
        },

        onSelectManager(data){
            if(data && Array.isArray(data)) {
                data = data[0];
            }
            if(data) {
                this.setManager[this.setManagerClickIdx]["NAME"] = `${data["EMP_ID"]} - ${data["FULL_NAME"]}`;
                this.setManager[this.setManagerClickIdx]["PK"] = data["THR_EMP_PK"];
            }
        },

        onSetManager(idx) {
            let data = this.setManager[idx]
            let colName = 'MANAGER_L'+idx;
            this.$refs.idGrid.onSet(colName, data.NAME, true);
            this.$refs.idGrid.onSet(colName+"_PK",  data.PK, true);
        },

        onSetConfirm(){
            this.$refs.idGrid.onSet("CONFIRM_HR_STATUS", this.selectedConfirmSet);
        },

        onSetRemark(){
            this.$refs.idGrid.onSet("REMARK", this.remarkSet);
        },

        cellDblClick(data) {
            let colManager = ["MANAGER_L1", "MANAGER_L2", "MANAGER_L3", "MANAGER_L4", "MANAGER_L5"];
            if(colManager.findIndex(q=> q == data.column.datafield) >=0 ) {
                this.rowClick = data.column.rowindex;
                this.colClick = data.column.datafield;
                this.$refs.employeeDialog.dialogIsShow = true;
            }
        },

        async onAdd(data) {
            if(data && Array.isArray(data)) {
                data = data[0];
            }

            if(data) {
                this.$refs.idGrid.onSet(this.colClick, `${data["EMP_ID"]} - ${data["FULL_NAME"]}`, true, this.rowClick);
                this.$refs.idGrid.onSet(this.colClick+"_PK", data["THR_EMP_PK"], true, this.rowClick);
                // this.dsoGetEmployeeInfo.para = [data.THR_EMP_PK];

                // const result = await this._dsoCall(this.dsoGetEmployeeInfo, 'process', false);
                // if(result) {
                //     let _data = result[0];
                //     this.$refs.idGrid.onSet(this.colClick, `${_data["EMP_ID"]} - ${_data["FULL_NAME"]}`, true, this.rowClick);
                //     this.$refs.idGrid.onSet(this.colClick+"_PK", _data["THR_EMP_PK"], true, this.rowClick);
                // }
            }

        },

        onValidate(){
            //let isValid = true;
            let updateData = this.$refs.idGrid.getData();
            updateData = updateData.filter(q => q["_rowstatus"] == 'u');

            updateData.forEach(data => {
                for(let i = 1; i<5; i++) {
                    let emp = `${data["EMP_ID"]} - ${data["FULL_NAME"]}`;

                    let manager_pk = data[`MANAGER_L${i}_PK`];

                    if(manager_pk == null || manager_pk== undefined) continue;

                    for(let j = i+1; j<=5; j++)  {
                        let manager_pk2 =data[`MANAGER_L${j}_PK`];
                        if(manager_pk2 == null || manager_pk2== undefined) continue;

                        if(manager_pk == manager_pk2) {
                            this.showNotification("warning", `${emp}: ${this.$t("manager_duplicated")} `, '');
                            return false;
                        }

                    }
                }
            });

            return true;
        },

        getParameter() {
            let pa =[this.selectedEvaPeriod, this.selectedEvaGroup, this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.selectedPosType, this.searchText, this.selectedJoinFrom, this.selectedJoinTo, this.selectedType];
            return pa;
        },

        async onSearch(){
            this.dsoManagerConfirm.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dsoManagerConfirm);
        },

        async onSave() {
            if(this.selectedType == "02") { //nv chưa tự map manager
                this.$refs.idGrid.onSet("THR_EVA_MASTER_PK", this.selectedEvaPeriod, true);
            }

            let isValid = this.onValidate();

            if(isValid) {
                this.dsoManagerConfirm.para = this.getParameter();
                this.$refs.idGrid.onSave(this.dsoManagerConfirm);
            }
        },

        async onDelete(){
        },

        async onPrint(){},

        async onConfirm(){
            this.$refs.idGrid.onSet("CONFIRM_HR_STATUS", this.confirmAction);
            this.dsoConfirm.para = this.getParameter();
            this.$refs.idGrid.onSave(this.dsoConfirm, true, 5);
        },
    },
}
</script>
<style>
    .cellConfirm1050050 {
        background-color: #FFCC80 !important;
    }
</style>