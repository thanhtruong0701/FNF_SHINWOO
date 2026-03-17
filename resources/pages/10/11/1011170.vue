<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize" >
        <v-row align="center" class="px-2">
            <hr-basic-filter ref="filter"
                @onsearch="onSearch" @onadd="onSelectEmployee" @onsave="onSave" @ondelete="onDelete"
                :isProcess="isProcessing"
                @orgchanged="orgchanged"
            ></hr-basic-filter>
        </v-row>
        <v-row class="px-4  py-1" >
            <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  outlined  :label="$t('preg_from')"  class="px-0" v-model="selectedPregFrom" start></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  outlined  :label="$t('preg_to')" default class="px-0" v-model="selectedPregTo" start></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseDatePicker  outlined  :label="$t('report_date')"  class="px-0" v-model="selectedReportDate" default></BaseDatePicker>
            </v-col>
            <v-col cols="12" lg="6" class="px-0 py-1">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 ">
                       <BaseSelect  :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('search_type')"   :lstData="lstSearchType" v-model="selectedSearchType" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 ">
                        <BaseInput :outlined="true"  :label="$t('from_value')" v-model="selectedFromVal"  number ></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 ">
                        <BaseInput :outlined="true"  :label="$t('to_value')" v-model="selectedToVal" number ></BaseInput>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>

        <BaseGridView :headertype="1" 
            ref='idGrid' :id="'idGrid'"
            :height="limitHeight"
            :header="header" 
            :menu_cd="'1011170'"
        ></BaseGridView>

        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="true" :sex="'F'"></employee-dialog>
    </v-container>  
</template>



<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';


export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-basic-filter': HRBasicFilter,
        'employee-dialog':EmployeeDialog,
    },

    data: () => ({
        selectedCompany: null,
        selectedPregFrom: null,
        selectedPregTo: null,
        selectedReportDate: null,
        selectedSearchType: null,
        selectedOperateType:null,
        selectedFromVal:null,
        selectedToVal:null,

        lstSearchType:[],
        lstOrg: [],
        header:[],

        dso: {
            type: 'grid',
            selpro: 'hr_sel_1011170_pregnant',
            updpro: 'hr_upd_1011170_pregnant',
            elname: [
                "_rowstatus", "PK", "THR_EMP_PK", "PREGNANT_DATE", "PREG_WK_FOR_FIRST_CHECK", "PERIOD_1", "PERIOD_2", "PERIOD_3", "PERIOD_4", "PERIOD_5", "REMARK"
            ],
            cache_yn: 'N'
        },
    }),



    created() {
        this.prepareCommonData();
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return 650
        },
    },


    methods: {
        async prepareCommonData() {
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            this.lstSearchType = [
                {CODE: "01", NAME: this.$t("pregnant_week")},
                {CODE: "02", NAME: this.$t("pregnant_week_for_first_check")},
            ];
        },

        async orgchanged(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];
                this.header= [
                    { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width: 250},
                    { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
                    { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: "", width: 250},
                    { title: ("join_dt"        ) , field:"JOIN_DT"          , editable: false  , type: "date",format: this.curLang.DATE_FORMAT },
                    { title: ("pregnant_dt"        ) , field:"PREGNANT_DATE"  , editable: false  , type: "date",format: this.curLang.DATE_FORMAT },
                    { title: ("pregnant_week"      ) , field:"PREGNANT_WEEK"        , editable: false  , type: "number", format:"###,###,###.##", width: 150},
                    { title: ("pregnant_week_for_first_check") , field:"PREG_WK_FOR_FIRST_CHECK"        , editable: true  , type: "number", width: 250},

                    { title: ("1st"        ) , field:"PERIOD_1"  , editable: true  , type: "date",format: this.curLang.DATE_FORMAT, group1: this.$t("pregnant_check_period") },
                    { title: ("2st"        ) , field:"PERIOD_2"  , editable: true  , type: "date",format: this.curLang.DATE_FORMAT, group1: this.$t("pregnant_check_period") },
                    { title: ("3st"        ) , field:"PERIOD_3"  , editable: true  , type: "date",format: this.curLang.DATE_FORMAT, group1: this.$t("pregnant_check_period") },
                    { title: ("4st"        ) , field:"PERIOD_4"  , editable: true  , type: "date",format: this.curLang.DATE_FORMAT, group1: this.$t("pregnant_check_period") },
                    { title: ("5st"        ) , field:"PERIOD_5"  , editable: true  , type: "date",format: this.curLang.DATE_FORMAT, group1: this.$t("pregnant_check_period") },
                    { title: ("remark"        ) , field:"REMARK"  , editable: true  , type: "" , width: 250},

                ];

            
                this.$refs.idGrid.Clear();
            }
        },

        getParameters(p_search){
            let pa = [...p_search];
            pa.push(this.selectedPregFrom);
            pa.push(this.selectedPregTo);
            pa.push(this.selectedReportDate);
            pa.push(this.selectedSearchType);
            pa.push(this.selectedFromVal);
            pa.push(this.selectedToVal);

            return pa;
        },

        async onSearch(p_search) {
            this.dso.para = this.getParameters(p_search);
            await this.$refs.idGrid.onSearch(this.dso);
        },

        onSelectEmployee(){
            this.$refs.employeeDialog.dialogIsShow = true
        },

        async onAdd(datas) {
            if (datas && !Array.isArray(datas)) {
                const selectedData = datas;

                let newRow = {
                    PK: 0,
                    THR_EMP_PK: selectedData.PK,
                    ORGANIZATION: selectedData.ORG_NM,
                    TCO_ORG_PK: selectedData.TCO_ORG_PK,
                    EMP_ID: selectedData.EMP_ID,
                    FULL_NAME: selectedData.FULL_NAME,
                    JOIN_DT: selectedData.JOIN_DT,
                    _rowstatus: 'i'
                };

                this.$refs.idGrid.onAdd(newRow);
            } else {
                // xu ly array
                datas = datas.map(x => {
                    const selectedData = x;

                    let newRow = {
                        PK: 0,
                        THR_EMP_PK: selectedData.PK,
                        ORGANIZATION: selectedData.ORG_NM,
                        TCO_ORG_PK: selectedData.TCO_ORG_PK,
                        EMP_ID: selectedData.EMP_ID,
                        FULL_NAME: selectedData.FULL_NAME,
                        JOIN_DT: selectedData.JOIN_DT,
                        _rowstatus: 'i'
                    };

                    return newRow;
                });

                this.$refs.idGrid.onAdds(newRow);
            }
        },

        async onSave(p_search) {
            this.dso.para = this.getParameters(p_search);
            await this.$refs.idGrid.onSave(this.dso);
        },

        async onDelete(p_search) {
            this.dso.para = this.getParameters(p_search);
            await this.$refs.idGrid.onDelete(this.dso);
        },
    }
} </script>