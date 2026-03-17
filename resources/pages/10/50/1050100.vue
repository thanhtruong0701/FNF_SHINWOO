<template>
  <GwGridLayout dense align="start" justify="space-between" colsPerRow="4" containerClass="py-0" @callBackHeight="parentLayoutHeight = $event">
    <BaseSelect outlined item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" />
    <BaseSelect outlined item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedEvaPeriod" />
    <BaseSelect outlined item-value="PK" item-text="NAME" :label="$t('eva_group')" :lstData="lstEvaGroup" v-model="selectedEvaGroup" />
    <GwFlexBox justify="end">
      <BaseButton btn_type="default" :btn_text="$t('get_result')" :disabled="isProcessing" @onclick="onProcessConfirm('GET_RESULT', getResultBefore) " mdi-icon="mdi-note-edit-outline"/>
      <BaseButton btn_type="default" :btn_text="$t('final_result')" :disabled="isProcessing" @onclick="onProcessConfirm('GET_FINAL_RESULT', getFinalResult) " mdi-icon="mdi-note-edit-outline"/>
      <v-spacer></v-spacer>
      <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
      <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
    </GwFlexBox>

    <HROrg :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged" />

    <GwFlexBox justify="start" colspan="3" :noWrap="true">
      <BaseSelect outlined item-text="NAME" item-value="CODE" :label="$t('nation')" :lstData="lstNation" v-model="selectedNation" class="px-1"/>
      <BaseSelect outlined item-text="NAME" item-value="CODE" :label="$t('status')" :lstData="lstStatus" v-model="selectedStatus" class="px-1"/>
    </GwFlexBox>

    <BaseSelect colspan="3"  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('special_case')" :lstData="lstSpecialCase" v-model="selectedSpecialCase" > </BaseSelect>

    <GwFlexBox justify="end" colspan="3" :noWrap="true">
      <BaseSelect outlined item-text="NAME" item-value="CODE" :label="$t('step')" :lstData="lstEvaStep" v-model="selectedEvaStep" />

      <BaseButton btn_type="icon" mdi-icon="mdi-database-lock-outline" :icon_color="'red'" :btn_text="$t('close')" :disabled="isProcessing" @onclick="openCloseAction ='CLOSE'; confirmOpenClose()"/>
      <BaseButton btn_type="icon" mdi-icon="mdi-database-edit-outline" :btn_text="$t('open')" :disabled="isProcessing" @onclick="openCloseAction ='OPEN'; confirmOpenClose()"/>
    </GwFlexBox>

    <GwFlexBox justify="start" colspan="3" :noWrap="true">
      <BaseButton btn_type="default" icon_type="hide_kpi" :btn_text="$t('hide_kpi')" v-if="show_kpi_yn" mdi-icon="mdi-backburger" @onclick="(show_kpi_yn = !show_kpi_yn)" />
      <BaseButton btn_type="default" icon_type="show_kpi" :btn_text="$t('show_kpi')"   v-else mdi-icon="mdi-forwardburger" @onclick="(show_kpi_yn = !show_kpi_yn)" />

      <BaseSelect  outlined item-text="NAME" item-value="CODE" :label="$t('employee_type')" :lstData="lstEmpType" v-model="selectedEmpType" />
    </GwFlexBox>
    
    <BaseInput colspan="6" outlined :clearable="false" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" ></BaseInput>
    <BaseSelect colspan="3" outlined item-text="NAME" item-value="CODE" :label="$t('eva_status')" :lstData="evaStatusList" v-model="selectedEvaStatus" />
    


    <v-row  :colspan="show_kpi_yn ? 4 : 0" v-show="show_kpi_yn" class="px-2">
      <BaseGridView :headertype="1" ref='idGridKPI' 
          :height="(gridHeight/2)" :header="headerKPI" 
          :editable="true" :id="'idGridKPI'" :label-right="$t('kpi_list')"
          @cellClick="cellClick" :selectionmode="'singlerow'"
      ></BaseGridView>

      <BaseGridView :headertype="1" ref='idGridKPIDetail' class="py-1"
          :height="(gridHeight/2)" :header="headerKPIDetail" 
          :editable="true" :id="'idGridKPIDetail'" :label-right="$t('kpi_detail')"
          :selectionmode="'singlerow'"
      ></BaseGridView>
    </v-row>

    <BaseGridView
    :colspan="show_kpi_yn ? 8 : 12"
      id="idGrid"
      ref="idGrid"
      :header="headers" 
      :headertype="1"  
      :height="gridHeight"
      :editable="true" 
      :rowsheight="60"
      @cellDblClick="cellDblClick"
    />

    <leadershipDialog ref="leadershipDialog" :value="cellClickValue"></leadershipDialog>
    <monthlyDialog ref="monthlyDialog" :value="cellClickValue"></monthlyDialog>

  </GwGridLayout>
</template>

<script>
import leadershipDialog from '@/components/part/10/50/leadership_note_detail_dialog.vue';
import monthlyDialog from '@/components/part/10/50/monthly_note_detail_dialog.vue';
export default {
  layout: "default",
  middleware: "user",

  components: {
    HROrg: () => import("@/components/part/10/controls/hr_organization"),
    monthlyDialog, 
    leadershipDialog
  },

  data: (vm) => ({
    companyList: [],
    lstEvaPeriod: [],
    lstEvaGroup: [],
    lstOrg: [],
    lstNation: [],
    lstStatus: [],
    lstEmpType: [],
    headers: [],
    headerKPI:[],
    headerKPIDetail:[],
    lstGrade:[],
    lstEvaStatus:[],
    lstEvaStep:[],
    lstSpecialCase:[],
    evaStatusList: [],

    parentLayoutHeight: 0,
    selectedCompany: null,
    selectedEvaPeriod: null,
    selectedEvaGroup: null,
    selectedOrg: null,
    selectedNation: null,
    selectedStatus: null,
    selectedEmpType: null,
    searchText: null,
    show_kpi_yn:false,
    selectedKPI: null,
    maxManagerLine:2,
    comfirmerLine:99,
    selectedEvaStep:null,
    confirmerAdjust: null,
    openCloseAction: null,
    selectedSpecialCase:null,
    selectedEvaStatus: null,
    cellClickValue: null,

    dsoGetEvaPeriod: {
      type: 'grid',
      selpro: 'hr_sel_1050020_get_eva_period',
    },

    dsoGetEvaGroup: {
      type: 'grid',
      selpro: 'hr_sel_1050030_get_eva_group',
    },

    dso: {
      type: 'grid',
      selpro: 'hr_sel_1050100_emp_eva_list',
      //updpro: 'hr_upd_1050100_emp_eva_list',
      elname: [
        //'_rowstatus', 'THR_EVA_MASTER_PK', 'THR_EVA_GROUP_PK', 'THR_EVA_EMP_PK', 'CONFIRMER_RANK'
      ],
    },

    dsoKPI: {
        type: 'grid',
        selpro: 'hr_sel_1050090_eva_kpi',
    },

    dsoKPIDetail: {
        type: 'grid',
        selpro: 'hr_sel_1050090_eva_to',
    },

    dsoGetResultBefore: {
        type: "process",
        updpro: 'hr_pro_1050100_get_result',
    },

    dsoGetFinalResult: {
      type: "process",
      updpro: 'hr_pro_1050100_get_final',
    },

    dsoForceStep: {
      type: "process",
      updpro: 'hr_pro_1050100_force_step',
    },

  }),

  async created() {    

    this.lstOrg = await this._getOrgByUser(this.user.PK);
    await this.getDataList();
    this.createHeader();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    gridHeight() {
      return this._calculateHeight(this.parentLayoutHeight, 80)
    }
  },

  watch: {
    selectedCompany(value) {
      if (value) {
        this.getEvaPeriod();
      }
    },

    selectedEvaPeriod (value) {
      if (value) {
        this.getEvaGroup(value, "lstEvaGroup");
        if(this.show_kpi_yn == true) {
          this.getEvaPeriodKPI();
        }
        try { this.$refs.idGridKPIDetail.Clear(); } catch{}
      }
    },
    
    show_kpi_yn(value) {
      if(value == true) {
        setTimeout(() => {
          this.getEvaPeriodKPI();
        }, 500);
        
      }
      this.$refs.idGrid.resizeColumns();
    }
  },

  methods: {
    async getDataList() {

    },

    async orgchanged(org_pk, org) {
      if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
        this.companyList = await this._getCompanyByUser(this.user.PK);

        this.selectedCompany = org["TCO_COMPANY_PK"];
        let parentCodes = ["HR0009", "HR0022", "HR0017", "HR0102", "HR0101"];
        let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);

        this.lstNation = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...listCommonCode[0]];
        this.lstStatus = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...listCommonCode[1]];
        this.lstEmpType = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...listCommonCode[2]];
        this.evaStatusList = [{ CODE: "ALL", NAME: this.$t("select_all") },...listCommonCode[3]];

        this.lstEvaStatus = [ ...listCommonCode[3]];

        this.lstEvaStep = this.lstEvaStatus.filter(q => q["VAL1"] == 'Y');
        
        this.lstGrade = [...listCommonCode[4]];

        

        this.selectedStatus = "A";
      }
    },

    async getEvaPeriod() {
      this.dsoGetEvaPeriod.para = [this.selectedCompany];
      const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
      if(result) {
        this.lstEvaPeriod = [...result];
        try { this.selectedEvaPeriod = result[0].PK; } catch{}
      }
    },

    async getEvaGroup(eva_period, lstObj) {
      this.dsoGetEvaGroup.para = [eva_period];
      const result = await this._dsoCall( this.dsoGetEvaGroup, 'select', false);
      if(result) {
        this[lstObj] = [...result];
        if(lstObj == "lstEvaGroup") {
          this[lstObj].unshift({PK: "ALL", NAME: this.$t('select_all') });
        } 

        this.createHeader();
      }
    },

    async createHeader() {
      this.lstSpecialCase = await this._getCommonCode( "HR0248",  this.selectedCompany);
      let lstSpecialCaseGrid = [...this.lstSpecialCase];

      this.lstSpecialCase = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...this.lstSpecialCase];

      this.maxManagerLine = 2;
      this.comfirmerLine = 99;
      let evaPeriod = this.lstEvaPeriod.find(q => q.PK == this.selectedEvaPeriod);
      let scoreType = '01' //grade;
      if(evaPeriod) {
          this.maxManagerLine = evaPeriod.NUM_OF_MANAGER + 1; // vng-207 20230511 confirmer cho hien len luon
          scoreType = evaPeriod.SCORE_TYPE;
      }

      let lstAdjustStatus = [
        { CODE: "S",NAME: this.$t('save') },
        { CODE: "C",NAME: this.$t('confirm') },
        { CODE: "R",NAME: this.$t('reject') },
      ];

      
      this.headers = [
        { title: ("organization"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, width:200, fixed:true , cellclassname: this.cellClassName },
        { title: ("emp_id"), field: "EMP_ID", editable: false,type: "", fixed:true, cellclassname: this.cellClassName},
        { title: ("full_name"), field: "FULL_NAME", editable: false,type: "", width:200, fixed:true},
        { title: ("special_case" )     , field:"SPECIAL_CASE" , editable: false  , datasource: { KEY: 'CODE', VALUE: 'NAME', data: lstSpecialCaseGrid }, width:100 },
        { title: ("eva_group"), field: "THR_EVA_GROUP_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstEvaGroup }, width:200},
        

        { title: ("grade")       , field:"TOTAL_GRADE_L0"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 0<=this.maxManagerLine ? true: false, alignment: "center", group1: this.$t('self_eva')  , cellclassname: this.cellClassNameCloseManager  },
        { title: ("score")       , field:"TOTAL_SCORE_L0"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 0<=this.maxManagerLine ? true: false, group1: this.$t('self_eva'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L0"         , editable: false  , type: "", width:200, visible: 0<=this.maxManagerLine ? true: false, group1: this.$t('self_eva'), cellclassname: this.cellClassNameCloseManager},
        

        { title: ("grade")       , field:"TOTAL_GRADE_L1"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 1<=this.maxManagerLine ? true: false, alignment: "center", group1: 1 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L1"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 1<=this.maxManagerLine ? true: false, group1: 1 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L1"         , editable: false  , type: "", width:200, visible: 1<=this.maxManagerLine ? true: false, group1: 1 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L1"         , editable: false  , type: "", width:200, visible: 1<=this.maxManagerLine ? true: false, group1: 1 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        

        { title: ("grade")       , field:"TOTAL_GRADE_L2"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 2<=this.maxManagerLine ? true: false, alignment: "center", group1: 2 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L2"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 2<=this.maxManagerLine ? true: false, group1: 2 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L2"         , editable: false  , type: "", width:200, visible: 2<=this.maxManagerLine ? true: false, group1: 2 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L2"         , editable: false  , type: "", width:200, visible: 2<=this.maxManagerLine ? true: false, group1: 2 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        

        { title: ("grade")       , field:"TOTAL_GRADE_L3"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 3<=this.maxManagerLine ? true: false, alignment: "center", group1: 3 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L3"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 3<=this.maxManagerLine ? true: false, group1: 3 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L3"         , editable: false  , type: "", width:200, visible: 3<=this.maxManagerLine ? true: false, group1: 3 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L3"         , editable: false  , type: "", width:200, visible: 3<=this.maxManagerLine ? true: false, group1: 3 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},

        { title: ("grade")       , field:"TOTAL_GRADE_L4"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 4<=this.maxManagerLine ? true: false, alignment: "center", group1: 4 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L4"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 4<=this.maxManagerLine ? true: false, group1: 4 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L4"         , editable: false  , type: "", width:200, visible: 4<=this.maxManagerLine ? true: false, group1: 4 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L4"         , editable: false  , type: "", width:200, visible: 4<=this.maxManagerLine ? true: false, group1: 4 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},

        { title: ("grade")       , field:"TOTAL_GRADE_L5"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 5<=this.maxManagerLine ? true: false, alignment: "center", group1: 5 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L5"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 5<=this.maxManagerLine ? true: false, group1: 5 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L5"         , editable: false  , type: "", width:200, visible: 5<=this.maxManagerLine ? true: false, group1: 5 == this.maxManagerLine ? this.$t('confirmer') : this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L5"         , editable: false  , type: "", width:200, visible: 5<=this.maxManagerLine ? true: false, group1: 5 == this.maxManagerLine ? this.$t('confirmer') :  this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},

        { title: ("adjust_grade"), field: "CONFIRMER_ADJ_GRADE", editable: false, type: "", alignment: "center", group1: this.$t('confirmer'), cellclassname: this.cellClassNameCloseConfirmerAdjust, visible: false},
        { title: ("adjust_comment"), field: "CONFIRMER_ADJ_COMMENT", editable: false,type: "", group1: this.$t('confirmer'), cellclassname: this.cellClassNameCloseConfirmerAdjust},
        //{ title: ("confirmer_nm"), field: "CONFIRMER_NM", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: lstAdjustStatus }, alignment: "center", group1: this.$t('confirmer'), cellclassname: this.cellClassNameCloseConfirmerAdjust, visible: false},

        { title: ("monthly_note"), field: "MONTHLY_NOTE", editable: false,type: "html",  cellsrenderer: this.myCellHTML},
        { title: ("leadership_note"), field: "LEADERSHIP_NOTE", editable: false,type: ""},
       
        { title: ("rank_by_eva_group"), field: "CONFIRMER_RANK", editable: false,type: "", alignment: "center", cellclassname: this.cellClassNameCloseConfirmerRank},
        { title: ("confirmer_grade"), field: "CONFIRMER_GRADE", editable: false,type: "", alignment: "center", cellclassname: this.cellClassNameCloseConfirmerRank},
        { title: ("final_grade_before"), field: "F_GRADE_BEFORE", editable: false,type: "", alignment: "center", cellclassname: this.cellClassNameCloseConfirmerRank},
        
        { title: ("hr_final_grade"), field: "HR_GRADE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'CODE', data: this.lstGrade }, alignment: "center"},
        { title: ("final_grade"), field: "F_GRADE", editable: false,type: "", alignment: "center"},
        { title: ("kpi_grade"), field: "KPI_GRADE", editable: false,type: "", alignment: "center", cellclassname: this.cellClassName2},

        { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstEvaStatus }},


        { title: (".")          , field:"ADJUST_PK"         , editable: false  , type: "", visible: false},
        { title: (".")          , field:"FLAG"         , editable: false  , type: "", visible: false},
        
      ];


      let types = [
          { CODE: '01', NAME: this.$t("rate")} 
          , { CODE: '02', NAME: this.$t("head_count")} 
      ]
      this.headerKPI = [
          { title: ("seq" )     , field:"SEQ"        , editable: false  , type: "", width:50, fixed: true},
          { title: ("grade" )     , field:"GRADE"        , editable: false  , type: "", width:100, fixed: true},
          { title: ("type" )         , field:"TYPE"            , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: types }},
          { title: ("default_yn")       , field:"DEFAULT_YN"         , editable: false  , type: "boolean", width:100},
          { title: ("remark")       , field:"REMARK"         , editable: false  , type: "", width:200},

          { title: (".")          , field:"PK"         , editable: false  , type: "", visible: false},
          { title: (".")          , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
      ];

      this.headerKPIDetail = [
          { title: ("seq" )     , field:"SEQ"        , editable: false  , type: "", width:50, fixed: true},
          { title: ("option" )     , field:"OPTION"        , editable: false  , type: "", width:100, fixed: true},
          { title: ("num_of_emp")       , field:"NUM_OF_EMP"         , editable: false  , type: "number", width:100},
          { title: ("s")       , field:"S"         , editable: false  , type: "number", width:100},
          { title: ("a")       , field:"A"         , editable: false  , type: "number", width:100},
          { title: ("b")       , field:"B"         , editable: false  , type: "number", width:100},
          { title: ("c")       , field:"C"         , editable: false  , type: "number", width:100},
          { title: ("d")       , field:"D"         , editable: false  , type: "number", width:100},
          { title: ("remark")       , field:"REMARK"         , editable: false  , type: "", width:200},
          
          { title: (".")          , field:"PK"         , editable: false  , type: "", visible: false},
          { title: (".")          , field:"THR_EVA_KPI_PK"         , editable: false  , type: "", visible: false},
          { title: (".")          , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
      ];
    },

    myCellHTML(row, column, value, cellhtml) {
      let aaa = `<div style='display: flex; flex-direction: row; flex-wrap: wrap;' >
                    <ul>
                      ${value}
                    </ul>
                </div>`
      return aaa;
    },

    cellClassName(row, columnfield, value, rowdata) {
        if (rowdata.EXCEPTION_YN == "Y"||rowdata.EXCEPTION_YN == true) {
            return "cellConfirm1050100";
        }


        return this.cellClassStatus(rowdata);
    },

    cellClassName2(row, columnfield, value, rowdata) {

        if(rowdata.KPI_CHANGE_YN == "Y"||rowdata.KPI_CHANGE_YN == true) {
          return "cellChange1050100";
        }

        return this.cellClassStatus(rowdata);
    },

    cellClassNameCloseManager(row, columnfield, value, rowdata) {
      if(Number(rowdata.STATUS ) >= 150) { //hr0102
        return "cellClosed1050100";
      }

      return this.cellClassStatus(rowdata);
    },

    cellClassNameCloseConfirmerRank(row, columnfield, value, rowdata) {
      if(Number(rowdata.STATUS ) >= 165) { //hr0102
        return "cellClosed1050100";
      }

      return this.cellClassStatus(rowdata);
    },

    cellClassNameCloseConfirmerAdjust(row, columnfield, value, rowdata) {
      if(Number(rowdata.STATUS ) >= 175) { //hr0102
        return "cellClosed1050100";
      }

      return this.cellClassStatus(rowdata);
    },

    async getEvaPeriodKPI(){
        this.dsoKPI.para = [this.selectedEvaPeriod];
        this.$refs.idGridKPI.onSearch(this.dsoKPI);
    },

    cellClick(data) {
        this.selectedKPI = data.data;
        this.getEvaPeriodKPIDetail();
    },

    async getEvaPeriodKPIDetail(){
        this.dsoKPIDetail.para = [this.selectedKPI.PK];
        this.$refs.idGridKPIDetail.onSearch(this.dsoKPIDetail);
    },

    getParameter() {
      let pa = [
          this.selectedEvaPeriod, this.selectedEvaGroup,
          this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
          , this.selectedConfirmerGrade, this.selectedEvaStatus, this.selectedSpecialCase, this.user.THR_ABEMP_PK
      ];
      return pa;
    },

    onSearch() {
      this.dso.para = this.getParameter();
      this.$refs.idGrid.onSearch( this.dso );
    },

    onSave(){
      this.dso.para = this.getParameter();
      this.dso.updpro = "hr_upd_1050100_emp_eva_list";
      this.dso.elname = [
        '_rowstatus', 'THR_EVA_MASTER_PK', 'THR_EVA_GROUP_PK', 'THR_EVA_EMP_PK', 'HR_RANK' ,'HR_GRADE', 'HR_SCORE'
      ]

      this.$refs.idGrid.onSave( this.dso );
    },

    // onSaveAdjust(){
    //   this.$refs.idGrid.onSet("ADJUST_STATUS", this.confirmerAdjust);
    //   this.dso.para = this.getParameter();
    //   this.dso.updpro = "hr_upd_1050100_confirm_adjust";
    //   this.dso.elname = [
    //     "ADJUST_STATUS", "ADJUST_PK", "THR_EVA_MASTER_PK", "THR_EVA_EMP_PK"
    //   ]
      
    //   this.$refs.idGrid.onSave( this.dso );
    // },

    async confirmOpenClose(){
      // this.$refs.idGrid.onSet("STATUS", this.selectedEvaStep);
      // this.$refs.idGrid.onSet("FLAG", this.openCloseAction);
      // this.dso.para = this.getParameter();
      // this.dso.updpro = "hr_upd_1050100_open_close";
      // this.dso.elname = [
      //  "THR_EVA_MASTER_PK", "THR_EVA_EMP_PK", "STATUS", "FLAG"
      // ]
      
      // this.$refs.idGrid.onSave( this.dso );

      let message = '';
      if(this.selectedEvaGroup == 'ALL') {
        message = this.openCloseAction == 'CLOSE' ? 
                  this.$t('all_your_eva_group_will_be_force_close_do_you_want_to_continue') : 
                  this.$t('all_your_eva_group_will_be_force_close_do_you_want_to_continue');
      } else {
        let selectedGroup = this.lstEvaGroup.find(q => q["PK"] == this.selectedEvaGroup);
        message = this.openCloseAction == 'OPEN' ?  
                  `${selectedGroup.NAME}: ${this.$t('will_be_force_open_do_you_want_to_continue') }` :
                  `${selectedGroup.NAME}: ${this.$t('will_be_force_open_do_you_want_to_continue') }` 
                  ;
      }

      await this.onProcessConfirm(this.openCloseAction, this.onForceStep, message);

    },

    async onForceStep(){
      this.dsoForceStep.para = [this.selectedEvaPeriod, this.selectedEvaGroup, this.selectedEvaStep, this.openCloseAction];
      const result = await this._dsoCall(this.dsoForceStep, 'process', true);
      this.onSearch();
    },

    async getFinalResult(){
      this.dsoGetFinalResult.para = [this.selectedEvaPeriod, this.selectedEvaGroup]
      const result = await this._dsoCall(this.dsoGetFinalResult, 'process', true);
      this.onSearch();
    },

    async getResultBefore() {
      this.dsoGetResultBefore.para = [this.selectedEvaPeriod, this.selectedEvaGroup]
      const result = await this._dsoCall(this.dsoGetResultBefore, 'process', true);
    },

    cellDblClick(data){
      let col = data.column.datafield;

      this.cellClickValue = {THR_EMP_PK: data.data.THR_EMP_PK, FROM_DT: data.data.FROM_DT , TO_DT: data.data.TO_DT};

      if(col == "LEADERSHIP_NOTE") {
        this.$refs.leadershipDialog.dialogIsShow = true;
      }

      if(col == "MONTHLY_NOTE") {
        this.$refs.monthlyDialog.dialogIsShow = true;
      }
     
    },

        
  },
};
</script>
<style>
    .cellConfirm1050100 {
        background-color: #1E88E5 !important;
    }
    .cellChange1050100 {
        background-color: red !important;
    }
    .cellClosed1050100 {
        background-color: #FFCC80 !important;
    }
</style>