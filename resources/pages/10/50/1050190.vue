<template>
    <GwGridLayout dense align="start" justify="start" colsPerRow="4" containerClass="py-0" @callBackHeight="gridHeight = _calculateHeight($event,80)">
        <BaseSelect outlined item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1 "/>


         <GwFlexBox colspan="3"  justify="end" :noWrap="true">
            <v-sheet width="50%">
                <BaseDatePicker outlined :clearable="false" default  year :label="$t('from_year')" v-model="selectedFromYear" class="px-1 " />
            </v-sheet>
            <v-sheet width="50%">
                <BaseSelect outlined item-value="PK" item-text="NAME" :label="$t('period_from')" :lstData="lstPeriodFrom" v-model="selectedFrom" class="px-1 " />
            </v-sheet>
        </GwFlexBox>

         <GwFlexBox colspan="3"  justify="end" :noWrap="true">
            <v-sheet width="50%">
                <BaseDatePicker outlined :clearable="false" default year :label="$t('to_year')" v-model="selectedToYear" class="px-1 " />
            </v-sheet>
            <v-sheet width="50%">
                <BaseSelect outlined item-value="PK" item-text="NAME" :label="$t('period_to')" :lstData="lstPeriodTo" v-model="selectedTo" class="px-1 " />
            </v-sheet>
        </GwFlexBox>
        
        <GwFlexBox justify="end">
            <v-spacer></v-spacer>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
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

        <BaseInput colspan="3" :outlined="true" :clearable="false"  :label="$t('alarm_equal_or_larger_than')"  v-model="selectedAlarm"  ></BaseInput>

        <!-- row3 -->
        <GwFlexBox colspan="3"  justify="end"  :noWrap="true">
            <BaseSelect :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"    class="px-1 "/>
            <BaseSelect :outlined="true" :label="$t('pos_type')" v-model="selectedPosType" :lstData="lstPosType" item-text="NAME" item-value="CODE"    class="px-1 "/>
        </GwFlexBox>
        <BaseInput  colspan="6" :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"   class="px-1 " ></BaseInput>



        <BaseGridView :headertype="1" ref='idGrid' class="py-1" colspan="12"
          :height="(gridHeight)" :header="header" 
          :editable="false" :id="'idGrid'"
          @cellDblClick="cellDblClick"
      ></BaseGridView>

      <leadershipDialog ref="leadershipDialog" :value="cellClickValue"></leadershipDialog>
        
    </GwGridLayout>
</template>


<script>
import HROrg from '@/components/part/10/controls/hr_organization.vue';
import leadershipDialog from '@/components/part/10/50/leadership_note_detail_dialog.vue';

export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        HROrg
        , leadershipDialog
    },


    data: () => ({
        header:[],
        companyList:[],
        lstPeriodFrom:[],
        lstPeriodTo:[],
        lstOrg:[],
        lstNation:[],
        lstStatus:[],
        lstEmpType:[],
        lstPosType:[],
        lstPeriodHeader: null,
        
        gridHeight: 0,
        selectedCompany:null,
        selectedOrg:null,
        selectedFromYear:null,
        selectedFrom:null,
        selectedToYear:null,
        selectedTo: null,
        selectedNation:null,
        selectedStatus:null,
        selectedJoinFrom:null,
        selectedJoinTo:null,
        selectedAlarm: 3,
        selectedEmpType:null,
        selectedPosType: null,
        searchText:'',
        cellClickValue: null,
        
        dsoGetPeriod:{
            type: 'grid',
            selpro: 'hr_sel_1050190_get_period',
        },

        dsoGetPeriodHeader:{
            type: 'grid',
            selpro: 'hr_sel_1050190_get_header',
        },

        dsoInquiry: {
            type: 'grid',
            selpro: 'hr_sel_1050190_inquiry',
        },


    }),
    watch: {
        selectedCompany: function (value) {
            if (value) {
                this.prepareCommonData();
                this.getEvaPeriod(this.selectedFromYear, "lstPeriodFrom");
                this.getEvaPeriod(this.selectedToYear, "lstPeriodTo");
            }
        },
        selectedFromYear:function(val) {
            this.getEvaPeriod(val, "lstPeriodFrom");
        },
        selectedToYear:function(val) {
            this.getEvaPeriod(val, "lstPeriodTo");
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
        this.companyList = await this._getCompanyByUser(this.user.PK);
        this.lstOrg = await this._getOrgByUser(this.user.PK);
        this.prepareCommonData();
    },

    mounted(){
        
    },

    methods: {
        async prepareCommonData(){
            await this.createHeader();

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

        async getEvaPeriod(p_year, obj) {
            this.dsoGetPeriod.para =  [this.selectedCompany, p_year]
            
            const result = await this._dsoCall(this.dsoGetPeriod, 'select', false);
            if(result) {
                this[obj] = result;

                try {
                    if(obj == "lstPeriodFrom"){
                        this.selectedFrom = this.lstPeriodFrom[this.lstPeriodFrom.length-1].PK;
                    }

                    if(obj == "lstPeriodTo"){
                        this.selectedTo = this.lstPeriodTo[0].PK;
                    }
                } catch {}
            }

        },

        async createHeader(){

            let fromPeriod = this.lstPeriodFrom.find(q => q.PK == this.selectedFrom);
            let toPeriod = this.lstPeriodTo.find(q => q.PK == this.selectedTo);

            this.header = [
                { title: ("org_nm" )     , field:"ORG_NM"        , editable: false  , type: "", width:200, fixed: true},
                { title: ("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "", fixed: true},
                { title: ("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200, fixed: true},
                { title: ("join_dt")       , field:"JOIN_DT"         , editable: false  , type: "date" },
                { title: ("null_feedback")       , field:"NULL_FEEDBACK"         , editable: false  , type: "number", cellclassname: this.cellClassName},
            ];

            if(fromPeriod && toPeriod) {
                if( fromPeriod.YEAR < toPeriod.YEAR
                    || (fromPeriod.YEAR == toPeriod.YEAR && fromPeriod.SEQ > toPeriod.SEQ)
                ) {
                    this.showNotification("warning", this.$t("from_period_larger_than_to_period"), '');
                    return false;
                }

                //else
               
                this.dsoGetPeriodHeader.para= [this.selectedCompany, this.selectedFrom, this.selectedTo];
                const result = await this._dsoCall(this.dsoGetPeriodHeader, 'select', false);
                if(result) {
                    this.lstPeriodHeader = result;
                    result.forEach(q => {
                        this.header.push({ title: q.NAME , field: q.FIELD_NAME , editable: false  , type: "", alignment: 'center', group1: this.$t('note_period'), width: 200, isAdditionColumn: true});
                    });
                }
            } 

            return true;
        },

        cellClassName(row, columnfield, value, rowdata) {
            if(rowdata.NULL_FEEDBACK >= this.selectedAlarm) {
                return 'alarm1050190';
            } 
            return '';
        },

        async orgchanged(org_pk, org){
            if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany = org["TCO_COMPANY_PK"];
            }
        },

        cellDblClick(data){
            let col = data.column.datafield;

           // if(data.value != null && data.value != "" && col.startsWith('PERIOD_')) {
                //let _period = this.lstPeriodHeader.find(q => q.FIELD_NAME == col);

            let _periodFrom = this.lstPeriodHeader.find(q => q.PK == this.selectedFrom);
            let _periodTo = this.lstPeriodHeader.find(q => q.PK == this.selectedTo);
            
            this.cellClickValue = { THR_EMP_PK: data.data.THR_EMP_PK, FROM_DT: _periodFrom.FROM_DT, TO_DT: _periodTo.TO_DT };
           // }
            
            this.$refs.leadershipDialog.dialogIsShow = true;
        },

        getParameter() {
            let pa = [
                
            ];
            return pa;
        },

        async onSearch(){
            let bHeader = await this.createHeader();

            if(bHeader) {
                this.dsoInquiry.para = [
                    this.selectedCompany, this.selectedFrom, this.selectedTo, this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType
                    , this.selectedPosType, this.searchText, this.selectedJoinFrom, this.selectedJoinTo, this.selectedAlarm
                ]

                this.$refs.idGrid.onSearch(this.dsoInquiry);
            }
        },

        async onSave() {

        },

        async onAdd(){

        },

        async onDelete(){
        },

        async onPrint(){},
    },
}
</script>
<style>
.alarm1050190 {
    background-color: orange !important
};
</style>