<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="contentHeight = _calculateHeight($event,100)" :noPadding="true" class="overflow-x-hidden" >
            <GwGridLayout dense child colspan="3" colsPerRow="3" align="start" justify="center" :noPadding="true" class="overflow-x-hidden">
                <GwGridLayout dense child colspan="12" colsPerRow="3" align="start" justify="center" class="overflow-x-hidden">
                    <span colspan="12" style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('evaluation_info')}} </span>

                    <BaseSelect colspan="6" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedPeriod" class="px-1"> </BaseSelect>
                    <BaseSelect colspan="6" outlined item-value="CODE" item-text="NAME" :label="$t('eva_type')" :lstData="evaTypeList" v-model="periodInfo.EVA_TYPE"  class="px-1" readonly/>

                    <BaseDatePicker colspan="6" default outlined :label="$t('eva_period_from')" v-model="periodInfo.SCHEDULE_FROM"  class="px-1" readonly />
                    <BaseDatePicker colspan="6" default outlined :label="$t('eva_period_to')" v-model="periodInfo.SCHEDULE_TO"  class="px-1" readonly/>

                    <BaseTextarea  colspan="12" outlined :label="$t('description')" rows="4" v-model="periodInfo.DESCRIPTION" no-resize readonly  class="px-1" />

                    <BaseGridView :headertype="1" ref='idGridEmp'  colspan="12"
                        :height="gridHeightEmp" :header="headerEmp" 
                        :editable="true" :id="'idGridEmp'" 
                        @cellDblClick="cellDblClick"
                    ></BaseGridView>
                </GwGridLayout>
            </GwGridLayout>

            <GwGridLayout dense child colspan="9" colsPerRow="3" align="start" justify="center" :noPadding="true" class="overflow-x-hidden">
                <GwFlexBox colspan="12" justify="center"> 
                   <span style="font-weight: bold; color: red;font-size: larger;"> {{$t('do_evaluation_while_considering_factors') }}.</span>
                </GwFlexBox>
                <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                    :height="gridHeight" :header="header" 
                    :editable="true" :id="'idGrid'" 
                ></BaseGridView>
                
                <GwGridLayout dense child colspan="12" colsPerRow="4" :percentHeight="55"  align="start"  class="overflow-x-hidden">
                    <GwFlexBox colspan="12"  class="py-1" justify="end" align="center">
                        <span colspan="12" style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('eva_line')}} </span>
                        <span  class=" px-4">
                            <span v-for="(item, idx) in evaLine" :key="idx" class="px-1">
                                <span style="font-size: small;" :style=" item.CURR_STATUS =='Y' ? 'font-weight: 900; color: blue' : 'color: gray' ">{{item.CODE_NM}}</span> 
                                <span style="color: gray;" v-if="idx < evaLine.length-1 "> > </span>
                            </span>
                        </span>
                        <v-spacer></v-spacer>
                        <span style="font-weight: bold; color: red;" class="px-4">{{evaMssg}} </span>
                        <BaseButton btn_type="icon" icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing || buttons.CONFIRM_YN == 'N'" @onclick="onProcessConfirm('CONFIRM', onConfirm)"/>
                        <BaseButton btn_type="icon" icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing || buttons.CANCEL_YN == 'N'" @onclick="onProcessConfirm('CANCEL', onCancel)"/>

                        <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || buttons.SAVE_YN == 'N'" @onclick="onProcessConfirm('SAVE', saveEvaPeriodFactor)"/>
                        <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')" :disabled="isProcessing || buttons.CLEAR_YN == 'N'" @onclick="onProcessConfirm('CLEAR', onClear)"/>
                    </GwFlexBox>
                    
                    <GwGridLayout colspan="6" dense child colsPerRow="4" :percentHeight="20" 
                        v-for="(manager, idx) in managers" :key="idx"  
                        align="start" :noPadding="true" class="overflow-y-hidden overflow-x-hidden"
                        :borderColor=" manager.MANAGER_LEVEL == selectedEvaLevel ? 'rgb(var(--primary-color-start))' 
                                        : manager.MANAGER_LEVEL == 0 ? '#9E9E9E' : ''" 
                        :borderWidth="5"

                        :color="manager.MANAGER_LEVEL == selectedEvaLevel ? '#FFF9C4' : ''" 
                    >
                        <BasePhoto colspan="4" v-model="manager.PHOTO" ref="photo" readonly :width="photoWidth" :height="photoHeight" :view_origin="false"></BasePhoto>
                        <GwFlexBox colspan="8"  class="py-1" justify="start">
                            <v-row no-gutters class="py-0">
                                <span style="font-size:small; font-weight: bold;"> {{`${$t('level')}: ${manager.MANAGER_LEVEL} - ${manager.MANAGER_TYPE}`}} </span>
                            </v-row>
                            <v-row no-gutters class="py-0">
                                <span style="font-size:small; font-weight: bold;"> {{`${manager.EMP_ID} - ${manager.FULL_NAME}`}} </span>
                            </v-row>
                            <BaseTextarea  outlined :label="$t('opinion_max_500_char')" rows="2" 
                                :value="manager.OPINION" @input="manager.OPINION = $event" 
                                style="width:99%; font-size: small;" no-resize class="px-1" :disabled="manager.MANAGER_LEVEL != selectedEvaLevel" />
                            <v-row no-gutters >
                                <BaseInput :outlined="true"  :label="$t('total_score')" 
                                    :value="manager.TOTAL_SCORE" @input="manager.TOTAL_SCORE = $event" 
                                    number class="px-1 py-1" style="width:98%; font-size: small;" 
                                    v-if="periodInfo.SCORE_BY=='02' && periodInfo.SCORE_TYPE =='02'" :disabled="manager.MANAGER_LEVEL != selectedEvaLevel" 
                                ></BaseInput>
                                <BaseSelect outlined item-value="CODE" item-text="CODE" :label="$t('total_grade')" :lstData="lstEvaGrade" 
                                    :value="manager.TOTAL_GRADE" @input="manager.TOTAL_GRADE = $event" 
                                    style="width:100%; font-size: small;" 
                                    v-if="periodInfo.SCORE_BY=='02' && periodInfo.SCORE_TYPE =='01'"
                                    class="pl-1 pr-2 py-1" :disabled="manager.MANAGER_LEVEL != selectedEvaLevel" />
                            </v-row>
                        </GwFlexBox>
                    </GwGridLayout>
                </GwGridLayout>
                
            </GwGridLayout>
        </GwGridLayout>
    </v-container>  
</template>


<script>
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import HROrg from '@/components/part/10/controls/hr_organization.vue';
export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        'employee-dialog' :EmployeeDialog ,
        HROrg,
    },


    data: () => ({
        header:[],
        headerEmp:[],
        lstOrg:[],
        lstEvaPeriod:[],
        evaTypeList:[],
        managers:[],
        lstEvaGrade:[],
        lstElementType:[],
        lstFactorType:[],
        evaLine:[],

        contentHeight:0,
        selectedCompany:null,
        selectedOrg:null,
        selectedEvaLevel: 0,
        selectedEmployeePk:0,
        selectedPeriod: null,

        periodInfo: {
            PK: null
            , EVA_TYPE: null
            , SCHEDULE_FROM: null
            , SCHEDULE_TO: null
            , SCORE_BY: null
            , DESCRIPTION: null
        },

        buttons: {
            SAVE_YN: 'N',
            CLEAR_YN: 'N',
            CONFIRM_YN: 'N',
            CANCEL_YN: 'N'
        },

        dsoGetEvaPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050080_get_eva_period',
        },

        dsoGetEmployee: {
            type: 'grid',
            selpro: 'hr_sel_1050080_get_emplolyee',
        },

        dsoGetEvaManagerLine: {
            type: 'grid',
            selpro: 'hr_pro_1050070_eva_manager',
        },

        dsoFactor: {
            type: 'grid',
            selpro: 'hr_sel_1050080_eva_factor',
            updpro: "hr_upd_1050080_eva_factor",
            //elname: ["PK", "THR_EMP_PK", "THR_EVA_EMP_PK", "THR_EVA_FACTOR_PK", "THR_EVA_MASTER_PK", "THR_EVA_GROUP_PK", "ELEMENT_TYPE", "WEIGHT", "SCORE", "GRADE", "OPINION", "EVA_LEVEL"]
        },

        dsoOpinion: {
            type: "process",
            updpro: 'hr_pro_1050070_upd_opinion',
        },

        dsoCheckFunction: {
            type: "process",
            updpro: 'hr_pro_1050070_check_function',
        },

        dsoConfirm: {
            type: "process",
            updpro: 'hr_pro_1050070_eva_confirm',
        },

        dsoClear: {
            type: "process",
            updpro: 'hr_pro_1050070_eva_clear',
        },

        dsoGetEvaLine: {
            type: "process",
            updpro: 'hr_pro_1050070_get_eva_line',
        },
    }),
    watch: {
        selectedPeriod:function(value) {
            if(value) {
                this.getEvaPeriodInfo();
            }
        },
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        photoHeight() {
            let height = this.windowHeight;
            try {
                height = ( this.gridHeight *100/50 ) *17/100;
            } catch{}
            return height;
        },
        photoWidth() {
            return this.photoHeight *4/5;
        },
        gridHeight(){
            return this.contentHeight*0.4;
        },
        gridHeightEmp(){
            return this.contentHeight*0.6;
        },
        evaMssg (){
            let msg = "";
            // try {
            //     let manager = this.managers.find(q => q.MANAGER_LEVEL == this.selectedEvaLevel);
            //     if(manager.EVA_YN == 'N') {
            //         msg = this.$t('you_can_skip');
            //     }

            // } catch{}
            
            return msg;
        },

        currManager() {
            let manager = this.managers.find(q => q.MANAGER_LEVEL == this.selectedEvaLevel);
            return manager;
        },
    },

    async created() {
        this.selectedCompany =  this.user.TCO_COMPANY_PK ;
        this.lstOrg = await this._getOrgByUser(this.user.PK);
        this.prepareCommonData();
    },

    async mounted() {
        await this.getEvaPeriod();
    },

    methods: {
        async prepareCommonData(){
            let commcodes = await this._getCommonCode2( ['HR0245', 'HR0101', 'HR0219', 'HR0243'],  this.selectedCompany ); 
            this.evaTypeList = commcodes[0]; 
            this.lstEvaGrade = commcodes[1];
            this.lstElementType = commcodes[2];
            this.lstFactorType = commcodes[3];

            this.lstEvaGrade.unshift({ CODE: '', NAME: ' '});
            this.createHeader();
            
        },

        createHeader(){
            this.header = [
                { title: ("seq"), field: "SEQ", editable: false, type: "", width:50 },
                { title: ("element_type" )     , field:"ELEMENT_TYPE" , editable: false  , datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstElementType } , width:150},
                { title: ("element_nm" )     , field:"ELEMENT_NM"        , editable: false  , type: "", width:150, visible:false},
                { title: ("factor_type" )     , field:"FACTOR_TYPE" , editable: false  , datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstFactorType } , width:150, visible:false},
                { title: ("factor_nm" )     , field:"FACTOR_NM"        , editable: false  , type: "", width:400},
                { title: ("weight" )     , field:"WEIGHT"        , editable: false  , type: "number" , width:80, visible: false},
                
                { title: ("l0_score" )     , field:"L0_SCORE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 0  , visible: false, type: "number" , width:80, visible: false},
                { title: ("l0_grade" )     , field:"L0_GRADE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 0  , visible: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'CODE', data: this.lstEvaGrade } , width:80, visible: false},
                { title: ("l0_opinion" )   , field:"L0_OPINION" , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 0  , visible: true, type: "" , width:300},
                { title: ("l1_score" )     , field:"L1_SCORE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 1  , visible: 1<=this.selectedEvaLevel ? true: false, type: "number" , width:80, visible: false},
                { title: ("l1_grade" )     , field:"L1_GRADE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 1  , visible: 1<=this.selectedEvaLevel ? true: false, alignment: "center", type: "list", datasource: { KEY: 'CODE', VALUE: 'CODE', data: this.lstEvaGrade } , width:80, visible: false},
                { title: ("l1_opinion" )   , field:"L1_OPINION" , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 1  , visible: 1<=this.selectedEvaLevel ? true: false, type: "" , width:300},
                { title: ("l2_score" )     , field:"L2_SCORE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 2  , visible: 2<=this.selectedEvaLevel ? true: false, type: "number" , width:80, visible: false},
                { title: ("l2_grade" )     , field:"L2_GRADE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 2  , visible: 2<=this.selectedEvaLevel ? true: false, alignment: "center", type: "list", datasource: { KEY: 'CODE', VALUE: 'CODE', data: this.lstEvaGrade } , width:80, visible: false},
                { title: ("l2_opinion" )   , field:"L2_OPINION" , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 2  , visible: 2<=this.selectedEvaLevel ? true: false, type: "" , width:300},
                { title: ("l3_score" )     , field:"L3_SCORE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 3  , visible: 3<=this.selectedEvaLevel ? true: false, type: "number" , width:80, visible: false},
                { title: ("l3_grade" )     , field:"L3_GRADE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 3  , visible: 3<=this.selectedEvaLevel ? true: false, alignment: "center", type: "list", datasource: { KEY: 'CODE', VALUE: 'CODE', data: this.lstEvaGrade } , width:80, visible: false},
                { title: ("l3_opinion" )   , field:"L3_OPINION" , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 3  , visible: 3<=this.selectedEvaLevel ? true: false, type: "" , width:300},
                { title: ("l4_score" )     , field:"L4_SCORE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 4  , visible: 4<=this.selectedEvaLevel ? true: false, type: "number" , width:80, visible: false},
                { title: ("l4_grade" )     , field:"L4_GRADE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 4  , visible: 4<=this.selectedEvaLevel ? true: false, alignment: "center", type: "list", datasource: { KEY: 'CODE', VALUE: 'CODE', data: this.lstEvaGrade } , width:80, visible: false},
                { title: ("l4_opinion" )   , field:"L4_OPINION" , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 4  , visible: 4<=this.selectedEvaLevel ? true: false, type: "" , width:300},
                { title: ("l5_score" )     , field:"L5_SCORE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 5  , visible: 5<=this.selectedEvaLevel ? true: false, type: "number" , width:80, visible: false},
                { title: ("l5_grade" )     , field:"L5_GRADE"   , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 5  , visible: 5<=this.selectedEvaLevel ? true: false, alignment: "center", type: "list", datasource: { KEY: 'CODE', VALUE: 'CODE', data: this.lstEvaGrade } , width:80, visible: false},
                { title: ("l5_opinion" )   , field:"L5_OPINION" , cellclassname: this.cellClassName     , editable: this.selectedEvaLevel == 5  , visible: 5<=this.selectedEvaLevel ? true: false, type: "" , width:300},

                { title: (".")          , field:"PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EMP_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_EMP_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_FACTOR_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_GROUP_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"EVA_LEVEL"         , editable: false  , type: "", visible: false},
            ];

            this.headerEmp = [
                { title: ("seq"), field: "INDEX", editable: false, type: "", width:50 },
                { title: ("emp_id" )     , field:"EMP_ID" , editable: false, type: ""},
                { title: ("full_name" )     , field:"FULL_NAME" , editable: false  , type: "", width:200},
               
                { title: (".")          , field:"PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EMP_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_EMP_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_FACTOR_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_GROUP_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"EVA_LEVEL"         , editable: false  , type: "", visible: false},
            ];
        },

        cellClassName(row, columnfield, value, rowdata) {
            var thenum = columnfield.match(/\d+/)[0];

            if (thenum == this.selectedEvaLevel) {
                return "cellScore";
            }
            return this.cellClassStatus(rowdata);
        },

        async getEvaPeriod() {
            this.dsoGetEvaPeriod.para =  [this.selectedCompany]
            const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
            if(result) {
                this.lstEvaPeriod = [...result];
            }
        },

        async getEvaPeriodInfo() {
            this.periodInfo = this.lstEvaPeriod.find(q => q.PK == this.selectedPeriod);            
            this.getEmployees();
        },

        async getEmployees(){
            this.dsoGetEmployee.para = [this.selectedPeriod, this.user.THR_ABEMP_PK];
            this.$refs.idGridEmp.onSearch(this.dsoGetEmployee);
        },

        async cellDblClick(data) {
            this.selectedEmployeePk = data.data.THR_EMP_PK;
            this.selectedEvaLevel = data.data.MANAGER_LEVEL;

            this.getEvaPeriodManagerInfo();
            this.getEvaPeriodFactor();
            this.createHeader();
            this.$refs.idGrid.rebuildHeader();

            await this.wait(1000);


            if(this.periodInfo.SCORE_TYPE == '02') { //score by number thi moi show weight
                this.$refs.idGrid.setColumnsHidden(["WEIGHT"], false)

                for(let i = 0; i<= 5; i++) {
                    if(i <= this.selectedEvaLevel) {
                        this.$refs.idGrid.setColumnsHidden([`L${i}_SCORE`], false)
                    }
                }
                
            } else {
                for(let i = 0; i<= 5; i++) {
                    if(i <= this.selectedEvaLevel) {
                        this.$refs.idGrid.setColumnsHidden([`L${i}_GRADE`], false)
                    }
                }
            }

        },

        async getEvaPeriodManagerInfo() {
            //self level 0
            this.dsoGetEvaManagerLine.para =  [this.periodInfo.PK, this.selectedEmployeePk, this.selectedEvaLevel];
            const result = await this._dsoCall(this.dsoGetEvaManagerLine, 'select', false);
            if(result && result.length > 0) {
                this.managers = [...result];
                this.getEvaPeriodFunction();
            } else {
                this.managers = [];
            }
        },

        getParameterFactor() {
            let pa =  [this.periodInfo.PK, this.selectedEmployeePk, this.selectedEvaLevel];
            return pa;
        },

        async getEvaPeriodFactor() {
            this.dsoFactor.para =this.getParameterFactor();
            this.$refs.idGrid.onSearch(this.dsoFactor);
        },

        async getEvaPeriodFunction() {
            let manager = this.managers.find(q => q.MANAGER_LEVEL == this.selectedEvaLevel);
            this.dsoCheckFunction.para = [manager.PK];

            const result = await this._dsoCall(this.dsoCheckFunction, 'process', false);
            if(result && result.length > 0) {
                try{
                    let data = result[0];
                    this.buttons = {...data};
                } catch{}
            } 

            this.getEvaLine();
        },

        async getEvaLine(){
            this.dsoGetEvaLine.para = [this.selectedPeriod, this.selectedEmployeePk];

            const result = await this._dsoCall(this.dsoGetEvaLine, 'process', false);
            if(result && result.length > 0) {
                this.evaLine = [...result];
            } 
        },

        isValid() {
            let valid = true;
            let datas = this.$refs.idGrid.getData();
            if(this.periodInfo.SCORE_BY == '01') { // theo factor
                if(this.periodInfo.SCORE_TYPE == '01') {// THEO GRADE
                    for(let data of datas) {
                        if(data[`L${this.selectedEvaLevel}_GRADE`] == null || data[`L${this.selectedEvaLevel}_GRADE`] == "") {
                            valid = false;
                            this.showNotification("warning", this.$t("please_fill_all_grade"), '');
                            break;
                        }
                    }
                } else { //theo score
                    let totalWeight = 0;
                    let totalScore = 0;
                    for(let [idx, data] of datas) {
                        totalWeight += data.WEIGHT;
                        totalScore += Number(data[`L${this.selectedEvaLevel}_SCORE`]);

                        if(Number(data[`L${this.selectedEvaLevel}_SCORE`]) > data.WEIGHT) {
                            valid = false;
                            this.showNotification("warning", this.$t("score_larger_then_weight"), '');
                            break;
                        }
                    }

                    if(totalScore > totalWeight) {
                        valid = false;
                        this.showNotification("warning", this.$t("total_score_larger_then_total_weight"), '');
                    }
                }
            } else {
                if(this.periodInfo.SCORE_TYPE == '01') {// THEO GRADE
                    if(this.currManager.TOTAL_GRADE == null || this.currManager.TOTAL_GRADE == "") {
                        valid = false;
                        this.showNotification("warning", this.$t("please_select_total_grade"), '');
                    }
                } else { //theo score
                    if(this.currManager.TOTAL_SCORE == null || this.currManager.TOTAL_SCORE == "") {
                        valid = false;
                        this.showNotification("warning", this.$t("please_input_total_score"), '');
                    }

                    let totalWeight = 0;
                    for(let [idx, data] of datas) {
                        totalWeight += data.WEIGHT;
                    }

                    if(Number(this.currManager.TOTAL_SCORE) > totalWeight) {
                        valid = false;
                        this.showNotification("warning", this.$t("total_score_larger_then_total_weight"), '');
                    }
                }
            }

            return valid;
        },  

        async saveEvaPeriodFactor() {     
            this.$refs.idGrid.onSetAll("THR_EMP_PK",this.selectedEmployeePk, true);
            this.$refs.idGrid.onSetAll("EVA_LEVEL", this.selectedEvaLevel, true);

            if(!this.isValid())  return;

            /*if(this.periodInfo.SCORE_BY == '02') {
                //SCORE BY TOTAL
                if(this.periodInfo.SCORE_TYPE == '01') {
                    //TOTAL GRADE
                    this.$refs.idGrid.onSetAll(`L${this.selectedEvaLevel}_GRADE`, this.currManager.TOTAL_GRADE, true);
                } else  {
                    //total score
                    this.$refs.idGrid.onSetAll(`L${this.selectedEvaLevel}_SCORE`, this.currManager.TOTAL_SCORE, true);
                }
            }*/
            // /elname: ["PK", "THR_EMP_PK", "THR_EVA_EMP_PK", "THR_EVA_FACTOR_PK", "THR_EVA_MASTER_PK", "THR_EVA_GROUP_PK", "ELEMENT_TYPE", "WEIGHT", "SCORE", "GRADE", "OPINION", "EVA_LEVEL"]
            this.dsoFactor.elname = [
                "PK", "THR_EMP_PK", "THR_EVA_EMP_PK", "THR_EVA_FACTOR_PK", "THR_EVA_MASTER_PK", "THR_EVA_GROUP_PK", "ELEMENT_TYPE", "WEIGHT"
                , `L${this.selectedEvaLevel}_SCORE`
                , `L${this.selectedEvaLevel}_GRADE`
                , `L${this.selectedEvaLevel}_OPINION`
                , "EVA_LEVEL"
            ];

            this.dsoFactor.para =this.getParameterFactor();
            let res =  await this.$refs.idGrid.onSave(this.dsoFactor);

            if(res == true) {
                this.saveOpinion();
            }
        },

        async saveOpinion() {
            this.dsoOpinion.para = [ 
                this.currManager.PK, this.currManager.THR_EVA_EMP_PK, this.currManager.THR_EVA_MASTER_PK
                , this.selectedEvaLevel, this.currManager.OPINION, this.currManager.TOTAL_GRADE, this.currManager.TOTAL_SCORE  
            ];

            const result = await this._dsoCall(this.dsoOpinion, 'process', false);
            if(result && result.length > 0) {
                this.getEvaPeriodManagerInfo();
            }
        },

        async onClear(){
            this.dsoClear.para = [this.currManager.PK, this.currManager.THR_EVA_EMP_PK, this.currManager.THR_EVA_MASTER_PK, this.selectedEvaLevel];

            const result = await this._dsoCall(this.dsoClear, 'process', true);
            if(result && result.length > 0) {
                this.getEvaPeriodManagerInfo();
                this.getEvaPeriodFactor();
            }
        },

        async onConfirm(){
            this.dsoConfirm.para = [this.currManager.PK, 'Y'];

            const result = await this._dsoCall(this.dsoConfirm, 'process', true);
            if(result && result.length > 0) {
                this.getEvaPeriodManagerInfo();
            }
        },

        async onCancel(){
            this.dsoConfirm.para = [this.currManager.PK, 'N'];

            const result = await this._dsoCall(this.dsoConfirm, 'process', true);
            if(result && result.length > 0) {
                this.getEvaPeriodManagerInfo();
            }
        },

        async onPrint(){

        },
    },
}
</script>
<style>
    .cellScore {
        background-color: #FFE082 !important;
        
    }
</style>