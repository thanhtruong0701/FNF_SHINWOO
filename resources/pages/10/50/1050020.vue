<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,85)"  justify="start">
            <!-- row 1 -->
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1" > </BaseSelect>
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedEvaPeriod" class="px-1"> </BaseSelect>
            <BaseInput colspan="2" :outlined="true"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" class="px-1" ></BaseInput>

            <HROrg colspan="2" :lstData="lstOrg" v-model="selectedOrg" :label="$t('organization')" class="px-1"></HROrg>
            
            <GwFlexBox colspan="2"  class="py-1" justify="end" :noWrap="true">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>

                
                
                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete)"/>
            </GwFlexBox>


            <!-- row 2 -->
            <BaseSelect colspan="3"   :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_from_eva_period')" :lstData="lstEvaPeriod" v-model="copyEvaPeriodFrom" class="px-1"> </BaseSelect>
            <BaseSelect colspan="3"   :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_to_eva_period')" :lstData="lstEvaPeriod" v-model="copyEvaPeriodTo" class="px-1"> </BaseSelect>

            <GwFlexBox colspan="2"  class="py-1" justify="space-between" :noWrap="true">
                <BaseCheckbox :label="$t('include_group_factor')" v-model="copyIncludeFactor" true-value="Y" false-value="N" />
                <BaseButton btn_type="icon" icon_type="copy" :btn_text="$t('copy')" @onclick="onCopyConfirm" v-bind:disabled.sync="isProcessing" />
            </GwFlexBox>

            <GwFlexBox colspan="2"  class="py-1" justify="end" :noWrap="true">
                <HROrg :lstData="lstOrgSet" v-model="selectedOrgSet" :label="$t('set_organization')" class="px-1"></HROrg>
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSetOrg" v-bind:disabled.sync="isProcessing" />
            </GwFlexBox>

            <GwFlexBox colspan="2"  class="py-1" justify="end" :noWrap="true">
                <BaseInput colspan="2" :outlined="true"  :label="$t('num_of_row')" v-model="addNum" class="px-1" number style="width: 140px">
                    <template v-slot:append>
                        <div class="d-flex">
                            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd" class="ml-2"/>
                        </div>
                    </template>
                </BaseInput>
            </GwFlexBox>

            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'"  
                @cellDblClick="cellDblClick"
            ></BaseGridView>

        </GwGridLayout>
        <CommCodeModify ref="commcodemodify" :tco_company_pk="user.TCO_COMPANY_PK" :parent_code="'HR0008'" @callback2="callbackCode" :mode="'select'" :selectionmode="'checkbox'"></CommCodeModify>
    </v-container>  
</template>


<script>
import HROrg from '@/components/part/10/controls/hr_organization.vue';
import CommCodeModify from '@/components/dialog/CommonCodeModifyDialog';

export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        HROrg,
        CommCodeModify
    },


    data: () => ({
        gridHeight:null,

        selectedCompany:null,
        selectedEvaPeriod:null,
        copyEvaPeriodFrom:null, //copy
        copyEvaPeriodTo: null, //copy
        copyIncludeFactor: "N",
        searchText:"",
        selectedOrg:null,
        selectedOrgSet:null,
        rowClick: null,
        addNum:1,

        header:[],
        companyList:[],
        lstEvaPeriod: [],
        lstOrg:[],
        lstOrgSet:[],
        lstKPI:[],
        dsoGetEvaPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050020_get_eva_period',
        },

        dsoGetKPI: {
            type: 'grid',
            selpro: 'hr_sel_1050020_get_kpi',
        },
        
        dso: {
            type: 'grid',
            selpro: 'hr_sel_1050020_group',
            updpro: 'hr_upd_1050020_group',
            elname: [
                "_rowstatus", "PK", "THR_EVA_MASTER_PK", "THR_EVA_KPI_PK", "GROUP_ID", "GROUP_NM", "GROUP_LNM", "GROUP_FNM", "MBO_YN", "TCO_ORG_PK", "DESCRIPTION", 'EXCEPTION_POS_CODE_NM', 'EXCEPTION_POS_CODE', "SEQ"
            ],
            requirecol: [
                'GROUP_ID', "GROUP_NM"
            ]

        },
        dsoCopy: {
            type: "process",
            updpro: 'hr_pro_1050020_group_copy',
        }
    }),
    watch: {
        selectedCompany: function (value) {
            if (value) {
                this.getEvaPeriod();
            }
        },

        selectedEvaPeriod: function(value) {
            if(value) {
                this.createHeader();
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
        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);
            this.lstOrgSet = [...this.lstOrg];
            this.lstOrg.unshift({PK: "ALL", TEXT: this.$t('select_all') });
            this.companyList = await this._getCompanyByUser(this.user.PK);
        },

        async createHeader() {
            await this.getEvaKPI();


            this.header = [
                { title: ("period"), field: "THR_EVA_MASTER_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstEvaPeriod }, width:200, fixed:true },
                { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:50 , fixed:true},
                { title: ("group_id" )     , field:"GROUP_ID"        , editable: true  , type: "", fixed:true},
                { title: ("name" )     , field:"GROUP_NM"        , editable: true  , type: "", width:200},
                { title: ("lname" )     , field:"GROUP_LNM"        , editable: true  , type: "", width:200},
                { title: ("fname" )     , field:"GROUP_FNM"        , editable: true  , type: "", width:200},
                { title: ("mbo_yn" )     , field:"MBO_YN"        , editable: true  , type: "boolean", visible:false},
                { title: ("organization"), field: "TCO_ORG_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrgSet }, width:200 },
                { title: ("description" )     , field:"DESCRIPTION"        , editable: true  , type: "", width:200},
                { title: ("kpi_grade"), field: "THR_EVA_KPI_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'GRADE', data: this.lstKPI }, width:100 },
                { title: ("exception_pos" )     , field:"EXCEPTION_POS_CODE_NM" , editable: false  , type: "", width:200},
                { title: ("exception_pos" )     , field:"EXCEPTION_POS_CODE" , editable: false  , type: "", visible:false},
            ];
        },



        async getEvaPeriod() {
            this.dsoGetEvaPeriod.para =  [this.selectedCompany]
            
            const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
            if(result) {
                this.lstEvaPeriod = result;
                try { this.selectedEvaPeriod = result[0].PK; } catch{}

                //this.createHeader() ;
            }

        },

        async getEvaKPI() {
            this.dsoGetKPI.para =  [this.selectedEvaPeriod];
            
            const result = await this._dsoCall(this.dsoGetKPI, 'select', false);
            if(result) {
                this.lstKPI = [...result];
                this.lstKPI.unshift({PK: ' ', GRADE: ' '});
            }

        },

        getParameter() {
            let pa = [
                this.selectedEvaPeriod, this.searchText, this.selectedOrg
            ];
            return pa;
        },

        onSetOrg(){
            this.$refs.idGrid.onSet("TCO_ORG_PK", this.selectedOrgSet);
        },

        async onCopyConfirm() {
            await this.onProcessConfirm( "COPY", this.onCopy, this.$t('all_current_group_include_factors_of_to_period_will_be_delete_do_you_want_to_continue') );
        },

        async onCopy(){
            if(this.copyEvaPeriodFrom == this.copyEvaPeriodTo) {
                this.showNotification("warning", this.$t("cannot_copy_to_the_same_period"), '');
                return;
            }

            this.dsoCopy.para = [this.copyEvaPeriodFrom, this.copyEvaPeriodTo, this.copyIncludeFactor];
            const result = await this._dsoCall(this.dsoCopy, 'process', true);
            if(result) {
              this.onSearch();
            } 

        },

        cellDblClick(data) {
            if(data.column.datafield == "EXCEPTION_POS_CODE_NM") {
                this.rowClick = data.rowindex;
                this.$refs.commcodemodify.dialogIsShow = true;
            }
        },

        callbackCode(data){
            if(data) {
                let names = data.map(q =>{ return q["NAME"]});
                let codes = data.map(q =>{ return q["CODE"]});

                this.$refs.idGrid.onSet( "EXCEPTION_POS_CODE_NM", names.join(', '), true, this.rowClick );
                this.$refs.idGrid.onSet( "EXCEPTION_POS_CODE", codes.join(','), true, this.rowClick );
            }
        },

        async onSearch(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dso);
        },

        async onSave() {
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onSave(this.dso);
        },

        async onAdd(){
            let datas = [];
            let idx = 0;
            while(idx < this.addNum) {
                datas.push({
                    THR_EVA_MASTER_PK: this.selectedEvaPeriod
                    , SEQ: this.$refs.idGrid.getData().length + 1 + idx++
                });
            }

            this.$refs.idGrid.onAdds(datas, true);
        },

        async onDelete(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onDelete(this.dso);
        },

        async onPrint(){},
    },
}
</script>