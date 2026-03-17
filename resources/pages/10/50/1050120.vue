<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,90)" containerClass="py-0">
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1" > </BaseSelect>
            <BaseSelect colspan="1" :outlined="true" item-value="CODE" item-text="NAME" :label="$t('factor_type')" :lstData="lstFactorType" v-model="selectedFactorType" class="px-1" > </BaseSelect>
            <BaseSelect colspan="1" :outlined="true" item-value="CODE" item-text="NAME" :label="$t('active_yn')" :lstData="ynList" v-model="selectedActive" class="px-1" > </BaseSelect>
            <GwFlexBox colspan="3"  justify="end" :noWrap="true">
                <v-sheet class="mx-1" width="50%">
                    <BaseDatePicker null outlined :label="$t('active_from')" v-model="selectedFrom" />
                </v-sheet>
                <v-sheet class="mx-1" width="50%">
                    <BaseDatePicker null outlined :label="$t('active_to')" v-model="selectedTo" />
                </v-sheet>
            </GwFlexBox>
            <BaseInput colspan="2" outlined :clearable="false" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" ></BaseInput>

            <GwFlexBox colspan="2"  class="py-1" justify="end" :noWrap="true">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd"/>
                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete)"/>
            </GwFlexBox>

            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'"  
            ></BaseGridView>

        </GwGridLayout>

    </v-container>  
</template>


<script>
import moment from "moment";
export default {
    layout: 'default',
    middleware: 'user',
    components: { 
    },


    data: () => ({
        header:[],
        companyList:[],
        lstFactorType:[],
        lstFactorTypeGrid:[],

        gridHeight: 0,
        selectedCompany:null,
        selectedFactorType:null,
        selectedActive:null,
        selectedFrom:null,
        selectedTo:null,
        searchText:null,

        dso: {
            type: 'grid',
            selpro: 'hr_sel_1050120_note_factor',
            updpro: 'hr_upd_1050120_note_factor',
            elname: [
                "_rowstatus", 'PK', 'TYPE', 'FACTOR_ID', 'FACTOR_NM', 'FACTOR_FNM', 'FACTOR_LNM', 'MANDATORY_YN'
                , 'ACTIVE_YN', 'FROM_DT', 'TO_DT', 'REMARK', 'SEQ', 'TCO_COMPANY_PK'
            ],
            requirecol: [
                'TYPE', 'FACTOR_ID', "FACTOR_NM"
            ]

        },

    }),
    watch: {
        
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },

        ynList(){
            return [  
                { CODE: 'ALL', NAME: this.$t('select_all') },
                { CODE: 'Y', NAME: this.$t('yes') },
                { CODE: 'N', NAME: this.$t('no') },
            ]
        },
    },

    async created() {
        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){
            this.companyList = await this._getCompanyByUser(this.user.PK);
            this.createHeader();
        },

        async createHeader(){
            this.lstFactorType = await this._getCommonCode("HR0305" ,  this.selectedCompany  );
            this.lstFactorTypeGrid = [...this.lstFactorType];

            this.lstFactorType.unshift({CODE: 'ALL', NAME: this.$t('select_all')});


            this.header = [
                { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:50 , fixed:true, alignment:"center"},
                { title: ("type"), field: "TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstFactorTypeGrid } , width:150, fixed:true},
                { title: ("factor_id" )     , field:"FACTOR_ID"        , editable: true  , type: "", width:120 , fixed:true},
                { title: ("factor_nm" )     , field:"FACTOR_NM"        , editable: true  , type: "", width:200 },
                { title: ("factor_fnm" )     , field:"FACTOR_FNM"        , editable: true  , type: "", width:200 },
                { title: ("factor_lnm" )     , field:"FACTOR_LNM"        , editable: true  , type: "", width:200 },

                { title: ("mandatory_yn" )     , field:"MANDATORY_YN" , editable: true  , type: "boolean"},
                { title: ("active_yn" )     , field:"ACTIVE_YN" , editable: true  , type: "boolean"},
                { title: ("from_dt" )     , field:"FROM_DT" , editable: true  , type: "date"},
                { title: ("to_dt" )     , field:"TO_DT" , editable: true  , type: "date"},
                { title: ("remark" )     , field:"REMARK" , editable: true  , type: "", width:200},
                { title: ("." )     , field:"TCO_COMPANY_PK" , editable: false  , type: "", visible:false},
            ];
        },
       

        getParameter() {
            let pa = [
                this.selectedCompany, this.selectedFactorType, this.selectedActive, this.selectedFrom, this.selectedTo, this.searchText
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
                SEQ: this.$refs.idGrid.getData().length + 1 
                , TCO_COMPANY_PK: this.selectedCompany
                , ACTIVE_YN: 'Y'
                , FROM_DT: moment().format('YYYYMMDD')
            };
            this.$refs.idGrid.onAdd(data, true);
        },

        async onDelete(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onDelete(this.dso);
        },

        async onPrint(){},
    },
}
</script>