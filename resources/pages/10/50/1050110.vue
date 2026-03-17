<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,90)" containerClass="py-0">
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1" > </BaseSelect>
            <BaseDatePicker :clearable="false" colspan="1" default year outlined :label="$t('year')" v-model="selectedYear" />
            <GwFlexBox colspan="8"  class="py-1" justify="end" :noWrap="true">
                <BaseButton btn_type="text" :btn_text="$t('open')" @onclick="flagOpenClose='N'; onProcessConfirm('OPEN', onOpenClose)" :disabled="isProcessing"/>
                <BaseButton btn_type="text" :btn_text="$t('close')" @onclick="flagOpenClose='Y'; onProcessConfirm('CLOSE', onOpenClose)"  :disabled="isProcessing" />
                <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd"/>
                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete)"/>
            </GwFlexBox>

            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'"  
                @cellDblClick="cellDblClick"
                @row-updated="cellChanged"
            ></BaseGridView>
        </GwGridLayout>

        <CommCodeModify ref="commcodemodify" :tco_company_pk="selectedCompany" :parent_code="parentCode" @callback2="callbackCode" :mode="'select'" :selectionmode="'checkbox'"></CommCodeModify>
    </v-container>  
</template>


<script>
import CommCodeModify from '@/components/dialog/CommonCodeModifyDialog';
export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        CommCodeModify
    },


    data: () => ({
        header:[],
        companyList:[],
        lstExceptionType:[],

        gridHeight: 0,
        selectedCompany:null,
        selectedYear: null,
        parentCode:null,
        rowClick: null,
        flagOpenClose: null,

        dso: {
            type: 'grid',
            selpro: 'hr_sel_1050110_monthly_period',
            updpro: 'hr_upd_1050110_monthly_period',
            elname: [
                "_rowstatus", "PK", "YEAR", "NAME", "FROM_DT", "TO_DT", "REGISTER_FROM_DT", "REGISTER_TO_DT", "FEEDBACK_FROM_DT", "FEEDBACK_TO_DT"
                , "JOIN_DT_FROM", "JOIN_DT_TO"
                , "NOTE_FOR_EMP", 'NOTE_FOR_MNG', 'EXCEPTION_TYPE', "EXCEPTION_VALUE", 'EXCEPTION_VALUE_NM'
                , 'MANAGER_TYPE', "MANAGER_VALUE", 'MANAGER_VALUE_NM'
                , 'REMARK', 'SEQ', 'TCO_COMPANY_PK'
            ],
            requirecol: [
                'YEAR', 'NAME', "FROM_DT", 'TO_DT'
            ]

        },

        dsoOpenClose: {
            type: "process",
            updpro: 'hr_pro_1050110_open_close',
        },

    }),
    watch: {
        selectedYear:function(value) {
            if(value) {
                setTimeout(() => {
                    this.onSearch();
                }, 1000);
            }
        },
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
    },

    async created() {
        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){
            this.companyList = await this._getCompanyByUser(this.user.PK);

            this.lstExceptionType  =await this._getCommonCode("HR0304" ,  this.selectedCompany  );

            this.header = [
                { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:50 , fixed:true, alignment:"center"},
                { title: ("year" )     , field:"YEAR"        , editable: false  , type: "", width:50 , fixed:true, alignment:"center"},
                { title: ("title" )     , field:"NAME"        , editable: true  , type: "", width:200 , fixed:true},
                { title: ("note_from" )     , field:"FROM_DT"        , editable: true  , type: "date", width:120 },
                { title: ("note_to" )     , field:"TO_DT"        , editable: true  , type: "date", width:120 },
                { title: ("register_from" )   , field:"REGISTER_FROM_DT"        , editable: true  , type: "date", width:120 },
                { title: ("register_to" )     , field:"REGISTER_TO_DT"        , editable: true  , type: "date", width:120 },
                { title: ("feedback_from" )     , field:"FEEDBACK_FROM_DT"        , editable: true  , type: "date", width:120 },
                { title: ("feedback_to" )     , field:"FEEDBACK_TO_DT"        , editable: true  , type: "date", width:120 },

                { title: ("join_from" )     , field:"JOIN_DT_FROM"        , editable: true  , type: "date", width:120, visible: false },
                { title: ("join_to" )     , field:"JOIN_DT_TO"        , editable: true  , type: "date", width:120 },
                
                { title: ("note_for_emp" )     , field:"NOTE_FOR_EMP"        , editable: true  , type: "", width:250 },
                { title: ("note_for_mng" )     , field:"NOTE_FOR_MNG"        , editable: true  , type: "", width:250 },

                { title: ("exception_type"), field: "EXCEPTION_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstExceptionType } , width:150},
                { title: ("exception_value" )     , field:"EXCEPTION_VALUE_NM" , editable: false  , type: "", width:200},
                { title: ("exception_value" )     , field:"EXCEPTION_VALUE" , editable: false  , type: "", visible:false},

                { title: ("manager_type"), field: "MANAGER_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstExceptionType } , width:150},
                { title: ("manager_value" )     , field:"MANAGER_VALUE_NM" , editable: false  , type: "", width:200},
                { title: ("manager_value" )     , field:"MANAGER_VALUE" , editable: false  , type: "", visible:false},

                { title: ("close_yn" )     , field:"CLOSE_YN" , editable: false  , type: "boolean"},
                { title: ("close_by" )     , field:"CLOSE_BY" , editable: false  , type: ""},
                { title: ("close_dt" )     , field:"CLOSE_DT" , editable: false  , type: ""},
                { title: ("." )     , field:"TCO_COMPANY_PK" , editable: false  , type: "", visible:false},
            ];
        },

        cellDblClick(data) {
            debugger
            if(data.column.datafield == "EXCEPTION_VALUE_NM" ) {
                this.rowClick = data;

                let exceptionType = this.lstExceptionType.find( q=> q["CODE"] == data.data.EXCEPTION_TYPE );
                if(!exceptionType) {
                    this.showNotification("warning", this.$t("please_select_exception_type"), '');
                    return;
                }

                this.parentCode = exceptionType.VAL1;
                this.$refs.commcodemodify.dialogIsShow = true;
            }

            if(data.column.datafield == "MANAGER_VALUE_NM") {
                this.rowClick = data;

                let managerType = this.lstExceptionType.find( q=> q["CODE"] == data.data.MANAGER_TYPE );
                if(!managerType) {
                    this.showNotification("warning", this.$t("please_select_manager_type"), '');
                    return;
                }

                this.parentCode = managerType.VAL1;
                this.$refs.commcodemodify.dialogIsShow = true;
            }
            
        },

        callbackCode(data){
            if(data) {
                let names = data.map(q =>{ return q["NAME"]});
                let codes = data.map(q =>{ return q["CODE"]});

                this.$refs.idGrid.onSet( this.rowClick.column.datafield, names.join(', '), true, this.rowClick.rowindex );
                this.$refs.idGrid.onSet( this.rowClick.column.datafield.replace("_NM",""), codes.join(','), true, this.rowClick.rowindex );
            }
        },

        async cellChanged(args, rowData) {
            let data = { ...rowData };
            let col = args.datafield;
            let row = args.rowindex;
            if(col == "EXCEPTION_TYPE" ) {
                this.$refs.idGrid.onSet("EXCEPTION_VALUE", '', true, row);
                this.$refs.idGrid.onSet("EXCEPTION_VALUE_NM", '', true, row);
            }

            if(col == "MANAGER_TYPE" ) {
                this.$refs.idGrid.onSet("MANAGER_VALUE", '', true, row);
                this.$refs.idGrid.onSet("MANAGER_VALUE_NM", '', true, row);
            }
        },

        
        getParameter() {
            let pa = [
                this.selectedCompany, this.selectedYear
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

        async onAdd(){
            let data = {
                YEAR: this.selectedYear
                , SEQ: this.$refs.idGrid.getData().length + 1 
                , TCO_COMPANY_PK: this.selectedCompany
            };
            this.$refs.idGrid.onAdd(data, true);
        },

        async onDelete(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onDelete(this.dso);
        },

        async onOpenClose(){
            let selected = this.$refs.idGrid.onSelectedData();

            let data = null;
            if (selected && !Array.isArray(selected)) {
                data = {...selected};
            } else {
                data = {...selected[0]};
            }

            if(selected) {
                this.dsoOpenClose.para = [data.PK, this.flagOpenClose];
                const result = await this._dsoCall(this.dsoOpenClose, 'process', true);
                if(result) {
                    this.onSearch();
                } 
            } else {
                this.showNotification("warning", this.$t("please_select_period"), '');
            }

        },

        async onPrint(){},
    },
}
</script>