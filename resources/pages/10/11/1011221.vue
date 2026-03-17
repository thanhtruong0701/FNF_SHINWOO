<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <BaseTabs>
            <BaseTab :name="$t('management')" >
                <v-row align="center" class="px-2">
                    <hr-basic-filter ref="filter1"  :isProcess="isProcessing"
                        @onsearch="onSearch" @onsave="onSave" @onadd="onSelectEmployee" @ondelete="onDelete"
                        @orgchanged="orgchanged"
                    ></hr-basic-filter>
                </v-row>

                <v-row class="px-4 py-1" justify="center" align="center" >
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('treat_disc')" :lstData="lstTreatDis" v-model="selectedTreatDis" > </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 ">
                        <v-row no-gutters >
                            <v-col cols="12" lg="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedFromDate" outlined :label="$t('discipline_from_dt')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedToDate" outlined :label="$t('discipline_to_dt')" class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 ">
                        <BaseDatePicker default v-model="selectedEffectiveDate" outlined :label="$t('effective_date')" class="px-1 py-1" :clearable="false"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        
                    </v-col>
                </v-row>


                <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                    :height="limitHeight" :header="header" @row-updated="cellChanged"
                    :editable="true" :id="'idGrid'" 
                ></BaseGridView>
            </BaseTab>
            <BaseTab :name="$t('history')" >
                <v-row align="center" class="px-2">
                    <hr-basic-filter ref="filter2"  :isProcess="isProcessing" :buttons="['search']"
                        @onsearch="onSearch2" @orgchanged="orgchanged2"
                    ></hr-basic-filter>
                </v-row>

                <v-row class="px-4 py-1" justify="center" align="center" >
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('treat_disc')" :lstData="lstTreatDis2" v-model="selectedTreatDis2" > </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseDatePicker null v-model="selectedFromDate2" outlined :label="$t('discipline_from_dt')" class="px-0"></BaseDatePicker>
                    </v-col>

                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseDatePicker null v-model="selectedToDate2" outlined :label="$t('discipline_to_dt')" class="px-0"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        
                    </v-col>
                </v-row>


                <BaseGridView :headertype="1" ref='idGrid2'  colspan="12"
                    :height="limitHeight" :header="header2" 
                    :editable="false" :id="'idGrid2'" 
                ></BaseGridView>
            </BaseTab>
        </BaseTabs>
        

        

        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="true"></employee-dialog>
    </v-container>
</template>

<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import moment from "moment";

export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        'hr-basic-filter' :HRBasicFilter ,
        'employee-dialog' :EmployeeDialog ,
    },

    data: () => ({
        selectedCompany:null,
        selectedTreatDis:null,
        selectedFromDate:null,
        selectedToDate:null,
        selectedEffectiveDate: null,

        selectedCompany2:null,
        selectedTreatDis2:null,
        selectedFromDate2:null,
        selectedToDate2:null,


        header:[],
        lstOrg:[],
        lstTreatDis: [],
        header2:[],
        lstTreatDis2: [],

        dso:{
            type: 'grid',
            selpro: 'hr_sel_1011221_discipline',
            updpro: 'hr_upd_1011221_discipline',
            elname: [
                '_rowstatus', 'PK', 'THR_EMP_PK', 'DIS_DT', 'TREAT_DISC', 'REASON', 'PERIOD', 'START_DT', 'END_DT', 'TIMES', 'REMARK'
            ],
            requirecol: [
                "DIS_DT", "TREAT_DISC", "START_DT", "REASON"
            ]
        },

        dso2:{
            type: 'grid',
            selpro: 'hr_sel_1011221_discipline_his',
        },

        dsoValidate: {
            type: 'process',
            updpro: 'hr_pro_1011221_dis_validate',
            elname: [
                '_rowstatus', 'PK', 'THR_EMP_PK', 'DIS_DT', 'TREAT_DISC', 'REASON', 'PERIOD', 'START_DT', 'END_DT', 'TIMES', 'REMARK'
            ],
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
        

    },

    methods: {
        async orgchanged(org_pk, org){
            if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                let parentCodes = [ "HR0149" ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
                this.lstTreatDis = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ]; 
                this.lstOrg = await this._getOrgByUser(this.user.PK);

                this.header = [
                    { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true, width: 150 },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" , fixed: true, width: 150},
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", fixed: true, width: 250 },

                    { title: ("discipline_dt"), field: "DIS_DT", type: "date", editable: true, width: 150 },
                    { title: ("treat_disc"), field: "TREAT_DISC", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: [...listCommonCode[0]] }, width: 250 },
                    { title: ("reason"), field: "REASON", editable: true, type: "", width: 250 },

                    { title: ("period_unit"), field: "PERIOD_UNIT", editable: false, type: "", width: 150, visible:false },
                    { title: ("valid_period"), field: "VALID_PERIOD", editable: false, type: "", width: 150 },
                    { title: ("period"), field: "PERIOD", editable: false, type: "", width: 150 },

                    { title: ("start_date"), field: "START_DT", type: "date", editable: true, width: 100 },
                    { title: ("end_date"), field: "END_DT", type: "date", editable: true, width: 100 },

                    // { title: ("times"), field: "TIMES", editable: false, type: "", width: 70 },
                    { title: ("remark"), field: "REMARK", editable: true, type: "", width: 400 },


                    { title: ("_"), field: "PK", editable: false, type: "" , visible: false},
                    { title: ("_"), field: "THR_EMP_PK", editable: false, type: "" , visible: false},
                ];

                this.$refs.idGrid.Clear();
            }
        },

        async orgchanged2(org_pk, org){
            if( this.selectedCompany2 != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany2 = org["TCO_COMPANY_PK"];

                let parentCodes = [ "HR0149" ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
                this.lstTreatDis2 = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ]; 
                let lstOrg2 = await this._getOrgByUser(this.user.PK);

                this.header2 = [
                    { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: lstOrg2 }, fixed: true, width: 150 },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" , fixed: true, width: 150},
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", fixed: true, width: 250 },

                    { title: ("discipline_dt"), field: "DIS_DT", type: "date", editable: true, width: 150 },
                    { title: ("treat_disc"), field: "TREAT_DISC", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: [...listCommonCode[0]] }, width: 250 },
                    { title: ("reason"), field: "REASON", editable: true, type: "", width: 250 },

                    { title: ("period_unit"), field: "PERIOD_UNIT", editable: false, type: "", width: 150, visible:false  },
                    { title: ("valid_period"), field: "VALID_PERIOD", editable: false, type: "", width: 150 },
                    { title: ("period"), field: "PERIOD", editable: false, type: "", width: 150 },

                    { title: ("start_date"), field: "START_DT", type: "date", editable: true, width: 100 },
                    { title: ("end_date"), field: "END_DT", type: "date", editable: true, width: 100 },

                    // { title: ("times"), field: "TIMES", editable: false, type: "", width: 70 },
                    { title: ("remark"), field: "REMARK", editable: true, type: "", width: 400 },


                    { title: ("_"), field: "PK", editable: false, type: "" , visible: false},
                    { title: ("_"), field: "THR_EMP_PK", editable: false, type: "" , visible: false},
                ];

                this.$refs.idGrid2.Clear();
            }
        },

        cellChanged(data) {
            if( ["TREAT_DISC", "START_DT", "END_DT"].includes(data.datafield) ) {
                data.row = this.$refs.idGrid._buildDataSaveDb(data.row);
                let control = this.$refs.idGrid.getControl();

                control.beginupdate();

                let treat = this.lstTreatDis.find(q => (data.datafield == "TREAT_DISC" && q.CODE == data.value ) ||  (data.datafield != "TREAT_DISC" && q.CODE == data.row.TREAT_DISC ) );
                let period = Number(treat.NUM1) == 0 ? NaN :  Number(treat.NUM1) ;
                let periodUnit =  treat.NUM2 ?? "D";
                let momentUnit = "";
                let setPeriod = (col, timestamp) => {
                    if(period < timestamp) {
                        this.showNotification("warning", this.$t("start_date_to_end_date_exceed_avaliable_period"));
                        control.setcellvalue(data.rowindex, col, data.oldvalue);
                    }else if(timestamp < 0) {
                        this.showNotification("warning", this.$t("start_date_cannot_larger_then_end_date"));
                        control.setcellvalue(data.rowindex, col, data.oldvalue);
                    } else {
                        control.setcellvalue(data.rowindex, "PERIOD", timestamp);
                    }

                };
                switch(periodUnit) {
                    case "D" : momentUnit = "days";break;
                    case "W" : momentUnit = "weeks";break;
                    case "M" : momentUnit = "months";break;
                    case "Y" : momentUnit = "years";break;
                    default : momentUnit = "days";break;
                }


                if(data.datafield == "TREAT_DISC") {
                    control.setcellvalue(data.rowindex, "PERIOD_UNIT", treat.NUM2);
                    control.setcellvalue(data.rowindex, "VALID_PERIOD", treat.NUM1);
                    control.setcellvalue(data.rowindex, "PERIOD", treat.NUM1);

                    if(period != NaN) {
                        let from_dt = moment(String(data.row.START_DT), "YYYYMMDD");
                        let to_dt = from_dt.add(period,  momentUnit);

                        control.setcellvalue(data.rowindex, "END_DT", this._formatDateForPicker(to_dt.format("YYYYMMDD")) );
                    } else {
                        control.setcellvalue(data.rowindex, "END_DT", "" );
                    }
                }

                if(data.datafield == "START_DT" && period != NaN && data.value) {
                    if(data.row.END_DT) {
                        let from_dt = moment(this._formatDateToSave(data.value) );
                        let to_dt = moment(String(data.row.END_DT), "YYYYMMDD");
                        let timestamp = to_dt.diff(from_dt, momentUnit , false);

                        setPeriod("START_DT",timestamp );
                    } else {
                        let from_dt = moment(this._formatDateToSave(data.value) );
                        let to_dt = from_dt.add(period,  momentUnit);

                        control.setcellvalue(data.rowindex, "END_DT", this._formatDateForPicker(to_dt.format("YYYYMMDD")) );
                    }
                }

                if((data.datafield == "END_DT" && period != NaN && data.value) ) {
                    let from_dt = moment(String(data.row.START_DT), "YYYYMMDD");
                    let to_dt = moment(this._formatDateToSave(data.value) );
                    let timestamp = to_dt.diff(from_dt, momentUnit , false);

                    setPeriod("END_DT",timestamp );
                }

                control.endupdate();
            }
        },



        getParameters(p_search) {
            return [...p_search, this.selectedTreatDis, this.selectedFromDate, this.selectedToDate, this.selectedEffectiveDate];
        },

         getParameters2(p_search) {
            return [...p_search, this.selectedTreatDis2, this.selectedFromDate2, this.selectedToDate2];
        },

        onSelectEmployee(){
            this.$refs.employeeDialog.dialogIsShow = true
        },

        onAdd(datas){
            if(datas) {
                let _datas = [];

                if(Array.isArray(datas)) {
                    _datas = [...datas];
                } else {
                    _datas = [datas];
                }

                _datas = _datas.map(q => {
                    q.DIS_DT = moment().format("YYYYMMDD");
                    q.START_DT = moment().format("YYYYMMDD");
                    return q;
                });

                this.$refs.idGrid.onAdds(_datas, true);
            }
        },

        onSearch(p_search){
            this.dso.para = this.getParameters(p_search);
            this.$refs.idGrid.onSearch(this.dso);
        },

        async onSave(p_search){
            this.dso.para = this.getParameters(p_search);

            let isValid = await this.validate();
            console.log(isValid);
            if(isValid) {
                this.$refs.idGrid.onSave(this.dso);
            }
        },

        modifyBulkData (res) {
            if(res.success) {
                let _res = res.data.map(q => { return q[0]; });
                return _res;
            } else {
                this.showNotification("danger", res.message);
                    return null;
            }
        },

        async validate() {
            let isValid = true;
            let isNext = true;
            let callback = (action) =>{ isNext =  true;};

            //await this.onProcessConfirm(null, callback,  this.$t(err["ERRMSG"]) );

            let datas = this.$refs.idGrid.getDataDb();
            if(datas?.length > 0) {
                let paras = [];
                for(let idx = 0; idx < datas.length; idx++) {
                    let data = datas[idx];
                    let para =  [];
                    this.dsoValidate.elname.forEach(col => { para.push(data[col]); });
                    paras.push(para);
                }

                let resValidate = await this.$axios.$post("dso/bulkinsertpro", { proc: this.dsoValidate.updpro, para: paras });
                resValidate = this.modifyBulkData(resValidate);
                
                if(resValidate && resValidate.length > 0) {
                    let idx = 0;
                    while(idx < resValidate.length) {
                        let res = resValidate[idx];

                        if(res["IN_MATERNITY"] == "Y"
                            && res["IN_LEFT_DT"] == "N" && res["IN_PREGNANCY"] == "N" && res["IN_TENDING_CHILD"] == "N"
                        ) {
                            isNext = false;
                            await this.onProcessConfirm(null, callback,  `${res.EMP_ID} - ${res.FULL_NAME}: ${this.$t("the_effective_time_overlaps_with_the_maternity_leave_period_do_you_want_to_continue")}` );
                        }

                        if(res["IN_LEFT_DT"] == "Y") {
                            this.showNotification("danger",  `${res.EMP_ID} - ${res.FULL_NAME}: ${this.$t("the_resignation_date_falls_within_the_effective_period")}`);
                            isNext = false;
                        }

                        if(res["IN_PREGNANCY"] != "N") {
                            if(res["IN_PREGNANCY"] == "A") {
                                isNext = false;
                                await this.onProcessConfirm(null, callback,  `${res.EMP_ID} - ${res.FULL_NAME}: ${this.$t("the_effective_time_overlaps_with_the_pregnancy_period_do_you_want_to_continue")}` );
                            }else {
                                this.showNotification("danger",  `${res.EMP_ID} - ${res.FULL_NAME}: ${this.$t("the_effective_time_overlaps_with_the_pregnancy_period")}`);
                                isNext = false;
                            }
                            
                        }

                        if(res["IN_TENDING_CHILD"] != "N") {
                            if(res["IN_PREGNANCY"] == "A") {
                                isNext = false;
                                await this.onProcessConfirm(null, callback,  `${res.EMP_ID} - ${res.FULL_NAME}: ${this.$t("the_effective_time_overlaps_with_the_tending_child_period_do_you_want_to_continue")}` );
                            }else {
                                this.showNotification("danger",  `${res.EMP_ID} - ${res.FULL_NAME}: ${this.$t("the_effective_time_overlaps_with_the_tending_child_period")}`);
                                isNext = false;
                            }
                        }

                        if(!isNext) {
                            isValid = false;
                            break;
                        }

                        isNext = true;
                        idx++;
                    }
                }

            }

            return isValid;
        },
        
        async onDelete(p_search){
            this.dso.para = this.getParameters(p_search);
            this.$refs.idGrid.onDelete(this.dso);
        },


        onSearch2(p_search){
            this.dso2.para = this.getParameters2(p_search);
            this.$refs.idGrid2.onSearch(this.dso2);
        },
    }
}
</script>

<style>

</style>