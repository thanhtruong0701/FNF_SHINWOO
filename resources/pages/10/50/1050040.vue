<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,90)">
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedPeriod" class="px-1"> </BaseSelect>
            <GwFlexBox colspan="6"  class="py-1" justify="end">  </GwFlexBox>
            
            <GwFlexBox colspan="3"  class="py-1" justify="end" :noWrap="true">
                <BaseSelect :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_from_eva_period')" :lstData="lstEvaPeriod" v-model="selectedPeriodCopy" class="px-1"> </BaseSelect>
                <BaseButton btn_type="icon" icon_type="copy" :btn_text="$t('copy')" @onclick="onCopyConfirm" v-bind:disabled.sync="isProcessing" />


                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')" :disabled="isProcessing" @onclick="onProcessConfirm('CLEAR', onClear)"/>
            </GwFlexBox>

            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :label-right="$t('double_click_on_row_to_choose_manager')"
                :rowsheight="120" 
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'" 
                @cellDblClick="cellDblClick"
            ></BaseGridView>

        </GwGridLayout>
        <employee-dialog ref="employeeDialog" @callBack="onAdd" :selectionmode="'singlerow'"></employee-dialog>
    </v-container>  
</template>


<script>
import EmployeeDialog from '@/components/part/10/50/1050060_eva_manager.vue';
export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        'employee-dialog':EmployeeDialog,
    },


    data: () => ({
        header:[],
        lstEvaPeriod:[], 
        
        gridHeight:null,
        selectedPeriod:null,
        rowClick:null,
        selectedPeriodCopy:null,



        dsoGetEvaPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050020_get_eva_period',
        },

        dsoManager: {
            type: 'grid',
            selpro: 'hr_sel_1050040_manager',
            updpro: 'hr_upd_1050040_manager',
            elname:[
                "_rowstatus", "PK", "THR_EVA_MASTER_PK", 'THR_EMP_PK', 'MANAGER_LINE', 'TYPE', 'MANAGER_PK'
            ],
        },

        dsoGetEmployeeInfo: {
            type: 'process',
            updpro: 'hr_pro_1050040_get_emp',
        },

        dsoCopy: {
            type: 'process',
            updpro: 'hr_pro_1050040_copy_manager',
        },
    }),
    
    watch: {
        selectedPeriod:function(value) {
            if(value) {
                this.onSearch();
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
        
    },

    async mounted() {
        await this.getEvaPeriod();
        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){
            let manager_type =  await this._getCommonCode( 'HR0244',  this.user.TCO_COMPANY_PK  ); 
            this.header = [
                { title: ("manager_line" )         , field:"MANAGER_LINE"            , editable: false  , type: "", alignment:"center", visible: false},
                { title: ("TYPE" )     , field:"TYPE"        , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: manager_type }, width:100, visible: false},
                { title: ("manager_line" )         , field:"LEVEL_NAME"            , editable: false  , type: "", width:200, cellclassname: this.cellClassName},
                { title: ("photo")       , field:"PHOTO"         , editable: false  , type: "imageBlob", cellclassname: this.cellClassName},
                { title: ("manager_id" )         , field:"EMP_ID"            , editable: false  , type: "", alignment:"center", width:150, cellclassname: this.cellClassName},
                { title: ("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200, cellclassname: this.cellClassName, fixed:true},
                { title: ("organization")       , field:"ORG_NM"         , editable: false  , type: "", width:300, cellclassname: this.cellClassName},
                { title: ("pos_type")       , field:"POS_TYPE"         , editable: false  , type: "", width:200, cellclassname: this.cellClassName},
                { title: ("status")       , field:"STATUS"         , editable: false  , type: "", width:200, visible: false, cellclassname: this.cellClassName},

                { title: ("THR_EMP_PK")       , field:"THR_EMP_PK"         , editable: false  , type: "", visible: false},
                { title: ("THR_EVA_MASTER_PK")       , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
                { title: ("MANAGER_PK")       , field:"MANAGER_PK"         , editable: false  , type: "", visible: false},
            ];
        },

        cellClassName(row, columnfield, value, rowdata) {
            if (rowdata.CONFIRM_HR_STATUS == "Y"||rowdata.CONFIRM_HR_STATUS == true) {
                return "cellConfirm1050040";
            }
            return this.cellClassStatus(rowdata);
        },

        async getEvaPeriod() {
            this.dsoGetEvaPeriod.para =  [this.user.TCO_COMPANY_PK]
            const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
            if(result) {
                this.lstEvaPeriod = [...result];
                try { this.selectedPeriod = result[0].PK; } catch{}
            }
        },

        cellDblClick(data) {
            this.rowClick = data.column.rowindex;
            this.$refs.employeeDialog.dialogIsShow = true;
        },

        async onAdd(data) {
            if(data && Array.isArray(data)) {
                data = data[0];
            }

            if(data) {
                this.dsoGetEmployeeInfo.para = [data.THR_EMP_PK];

                const result = await this._dsoCall(this.dsoGetEmployeeInfo, 'process', false);
                if(result) {
                    let _data = result[0];
                    this.$refs.idGrid.onSet("THR_EMP_PK",this.user.THR_ABEMP_PK, true, this.rowClick);
                    this.$refs.idGrid.onSet("THR_EVA_MASTER_PK",this.selectedPeriod, true, this.rowClick);
                    this.$refs.idGrid.onSet("MANAGER_PK", _data.THR_EMP_PK, true, this.rowClick);
                    this.$refs.idGrid.onSet("EMP_ID", _data.EMP_ID, true, this.rowClick);
                    this.$refs.idGrid.onSet("FULL_NAME", _data.FULL_NAME, true, this.rowClick);
                    this.$refs.idGrid.onSet("ORG_NM", _data.ORG_NM, true, this.rowClick);
                    this.$refs.idGrid.onSet("POS_TYPE", _data.POS_TYPE, true, this.rowClick);
                    this.$refs.idGrid.onSet("PHOTO", _data.PHOTO, true, this.rowClick);
                }

                
            }

        },

        getParameters(){
            let pa =  [this.selectedPeriod, this.user.THR_ABEMP_PK];
            return pa;
        },

        async onSearch(){
            this.dsoManager.para = this.getParameters();
            this.$refs.idGrid.onSearch(this.dsoManager);
        },

        
        async onSave() {
            let datas = this.$refs.idGrid.getData().filter(q => q.FULL_NAME && q.FULL_NAME.length>0 );
            let duplicated = this._findDuplicates(datas, ["MANAGER_PK", "EMP_ID", "FULL_NAME"], true);
            
            if(duplicated && duplicated.length > 0) {
                for(let d of duplicated) {
                    this.showNotification("warning", `${d.EMP_ID} - ${d.FULL_NAME}: ${this.$t("duplicated")}` , '');
                }
                return;
            }

            this.dsoManager.para = this.getParameters();
            this.$refs.idGrid.onSave(this.dsoManager, true, 50);
        },

        async onClear(){
            this.dsoManager.para = this.getParameters();
            this.$refs.idGrid.onSet("_rowstatus", "c", false);
            this.$refs.idGrid.onSave(this.dsoManager);
        },

        async onPrint(){},

        async onCopyConfirm() {
            let copyFrom = this.lstEvaPeriod.find(q => q.PK == this.selectedPeriodCopy);
            let copyTo = this.lstEvaPeriod.find(q => q.PK == this.selectedPeriod);

            let msg = `${ this.$t('copy_manager') }:\n ${copyFrom.NAME}=>${copyTo.NAME}.\n${this.$t('all_manager_mapping_will_be_deleted_do_you_want_to_continue')}  `;

            await this.onProcessConfirm( "COPY", this.onCopy, msg );
        },

        async onCopy(){
            if(this.selectedPeriodCopy == this.selectedPeriod) {
                this.showNotification("warning", this.$t("cannot_copy_to_the_same_period"), '');
                return;
            }

            this.dsoCopy.para = [this.selectedPeriodCopy, this.selectedPeriod, this.user.THR_ABEMP_PK];
            const result = await this._dsoCall(this.dsoCopy, 'process', true);
            if(result) {
                this.onSearch();
            } 

        },
    },
}
</script>
<style>
    .cellConfirm1050040 {
        background-color: #FFCC80 !important;
    }
</style>