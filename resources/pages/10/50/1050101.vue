<template>
  <GwGridLayout dense align="start" justify="space-between" colsPerRow="4" containerClass="py-0" @callBackHeight="parentLayoutHeight = $event">
    <BaseSelect outlined item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" />
    <BaseSelect outlined item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedEvaPeriod" />
    <BaseSelect outlined item-value="PK" item-text="NAME" :label="$t('eva_group')" :lstData="lstEvaGroup" v-model="selectedEvaGroup" />
    <GwFlexBox justify="end">
      <BaseButton btn_type="default" :btn_text="$t('confirm')" :disabled="isProcessing" icon_type="confirm"  @onclick="confirmAction='CONFIRM'; confirmResult() "/>
      <BaseButton btn_type="default" :btn_text="$t('cancel')" :disabled="isProcessing" icon_type="cancel"  @onclick="confirmAction='CANCEL'; confirmResult() "/>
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

    <GwFlexBox justify="start" colspan="3" :noWrap="true">
      <BaseButton btn_type="default" :btn_text="$t('get_result')" :disabled="isProcessing" @onclick="onProcessConfirm('GET_RESULT', getResult) " mdi-icon="mdi-note-edit-outline" />
      <BaseButton btn_type="default" :btn_text="$t('clear_result')" :disabled="isProcessing" @onclick="clearResult" icon_type="clear" />
    </GwFlexBox>

    <GwFlexBox justify="end" colspan="3" :noWrap="true">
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
      id="idGrid" ref="idGrid" :header="headers"  :headertype="1"   :height="gridHeight" :editable="true" 
      :rowsheight="60"
    />
  </GwGridLayout>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    HROrg: () => import("@/components/part/10/controls/hr_organization"),
  },

  data: (vm) => ({
    companyList: [],
    lstEvaPeriod: [],
    lstEvaGroup: [],
    lstOrg: [],
    lstOrgGrid: [],
    lstNation: [],
    lstStatus: [],
    lstEmpType: [],
    evaStatusList: [],
    lstEvaStatus:[],
    headers: [],
    headerKPI:[],
    headerKPIDetail:[],
    confirmerGradeList: [
      { value: "S", text: "S" },
      { value: "A", text: "A" },
      { value: "B", text: "B" },
      { value: "C", text: "C" },
      { value: "D", text: "D" }
    ],
    lstSpecialCase:[],

    parentLayoutHeight: 0,
    selectedCompany: null,
    selectedEvaPeriod: null,
    selectedEvaGroup: null,
    selectedOrg: null,
    selectedNation: null,
    selectedStatus: null,
    selectedEmpType: null,
    selectedConfirmerGrade: null,
    searchText: null,
    selectedEvaStatus: null,
    show_kpi_yn:false,
    selectedKPI: null,
    maxManagerLine:2,
    comfirmerLine:99,
    selectedSpecialCase:null,
    confirmAction:null,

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
      selpro: 'hr_sel_1050101_emp_eva_list',
      updpro: 'hr_upd_1050101_emp_eva_list',
      elname: [
      '_rowstatus', 'THR_EVA_MASTER_PK', 'THR_EVA_GROUP_PK', 'THR_EVA_EMP_PK', 'CONFIRMER_RANK_BEFORE', "CONFIRMER_ADJ_GRADE", "CONFIRMER_ADJ_COMMENT"
      ],
    },

    dsoKPI: {
        type: 'grid',
        selpro: 'hr_sel_1050101_eva_kpi',
    },

    dsoKPIDetail: {
        type: 'grid',
        selpro: 'hr_sel_1050101_eva_to',
    },

    dsoGetResult: {
        type: "process",
        updpro: 'hr_pro_1050101_get_result',
    },

    dsoClearResult: {
        type: "process",
        updpro: 'hr_pro_1050101_clear_result',
    },

    dsoConfirmCancel: {
        type: "process",
        updpro: 'hr_pro_1050101_confirm_cancel',
    },

    dsoCheckGetResult: {
        type: "process",
        updpro: 'hr_pro_1050101_check_get_res',
    },

  }),

  async created() {    
    this.confirmerGradeList.unshift({value: "ALL", text: this.$t('select_all') });

    this.lstOrg = await this._getOrgByUser(this.user.PK);
    this.lstOrgGrid = await this._getOrg(this.user.TCO_COMPANY_PK);
    await this.getDataList();
    this.createHeader();
    this.selectedConfirmerGrade = this.confirmerGradeList[0].value;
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
        let parentCodes = ["HR0009", "HR0022", "HR0017", "HR0102"];
        let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);

        this.lstNation = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...listCommonCode[0]];
        this.lstStatus = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...listCommonCode[1]];
        this.lstEmpType = [{ CODE: "ALL", NAME: this.$t("select_all") }, ...listCommonCode[2]];
        this.evaStatusList = [{ CODE: "ALL", NAME: this.$t("select_all") },...listCommonCode[3]];

        this.lstEvaStatus = [ ...listCommonCode[3]];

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

      let lstConfirmerGradeAdjust = [
        { CODE: "",NAME: " " },
        { CODE: "D",NAME: "D" },
      ];
      
      this.headers = [
        { title: ("organization"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrgGrid }, width:200, fixed:true  },
        { title: ("emp_id"), field: "EMP_ID", editable: false,type: "", fixed:true},
        { title: ("full_name"), field: "FULL_NAME", editable: false,type: "", width:200, fixed:true},

        { title: ("special_case" )     , field:"SPECIAL_CASE" , editable: false  , datasource: { KEY: 'CODE', VALUE: 'NAME', data: lstSpecialCaseGrid }, width:100 },
        { title: ("eva_group"), field: "THR_EVA_GROUP_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstEvaGroup }, width:200},

        { title: ("grade")       , field:"TOTAL_GRADE_L0"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 0<=this.maxManagerLine ? true: false, alignment: "center", group1: this.$t('self_eva'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L0"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 0<=this.maxManagerLine ? true: false, group1: this.$t('self_eva'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L0"         , editable: false  , type: "", width:200, visible: 0<=this.maxManagerLine ? true: false, group1: this.$t('self_eva'), cellclassname: this.cellClassNameCloseManager},
        

        { title: ("grade")       , field:"TOTAL_GRADE_L1"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 1<=this.maxManagerLine ? true: false, alignment: "center", group1: 1 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L1"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 1<=this.maxManagerLine ? true: false, group1: 1 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L1"         , editable: false  , type: "", width:200, visible: 1<=this.maxManagerLine ? true: false, group1: 1 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L1"         , editable: false  , type: "", width:200, visible: 1<=this.maxManagerLine ? true: false, group1: 1 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l1'), cellclassname: this.cellClassNameCloseManager},
        

        { title: ("grade")       , field:"TOTAL_GRADE_L2"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 2<=this.maxManagerLine ? true: false, alignment: "center", group1: 2 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L2"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 2<=this.maxManagerLine ? true: false, group1: 2 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L2"         , editable: false  , type: "", width:200, visible: 2<=this.maxManagerLine ? true: false, group1: 2 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L2"         , editable: false  , type: "", width:200, visible: 2<=this.maxManagerLine ? true: false, group1: 2 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l2'), cellclassname: this.cellClassNameCloseManager},
        

        { title: ("grade")       , field:"TOTAL_GRADE_L3"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 3<=this.maxManagerLine ? true: false, alignment: "center", group1: 3 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L3"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 3<=this.maxManagerLine ? true: false, group1: 3 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L3"         , editable: false  , type: "", width:200, visible: 3<=this.maxManagerLine ? true: false, group1: 3 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L3"         , editable: false  , type: "", width:200, visible: 3<=this.maxManagerLine ? true: false, group1: 3 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l3'), cellclassname: this.cellClassNameCloseManager},

        { title: ("grade")       , field:"TOTAL_GRADE_L4"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 4<=this.maxManagerLine ? true: false, alignment: "center", group1: 4 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L4"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 4<=this.maxManagerLine ? true: false, group1: 4 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L4"         , editable: false  , type: "", width:200, visible: 4<=this.maxManagerLine ? true: false, group1: 4 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L4"         , editable: false  , type: "", width:200, visible: 4<=this.maxManagerLine ? true: false, group1: 4 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l4'), cellclassname: this.cellClassNameCloseManager},

        { title: ("grade")       , field:"TOTAL_GRADE_L5"         , editable: false  , type: "", width:100, visible: scoreType =='01' && 5<=this.maxManagerLine ? true: false, alignment: "center", group1: 5 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},
        { title: ("score")       , field:"TOTAL_SCORE_L5"         , editable: false  , type: "", width:100, visible: scoreType =='02' && 5<=this.maxManagerLine ? true: false, group1: 5 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},
        { title: ("opinion")       , field:"OPINION_L5"         , editable: false  , type: "", width:200, visible: 5<=this.maxManagerLine ? true: false, group1: 5 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},
        { title: ("manager")       , field:"MANAGER_L5"         , editable: false  , type: "", width:200, visible: 5<=this.maxManagerLine ? true: false, group1: 5 == this.maxManagerLine ? this.$t('confimer') : this.$t('manager_l5'), cellclassname: this.cellClassNameCloseManager},

        { title: ("monthly_note"), field: "MONTHLY_NOTE", editable: false ,type: "html",  cellsrenderer: this.myCellHTML},
        { title: ("leadership_note"), field: "LEADERSHIP_NOTE", editable: false,type: "html",  cellsrenderer: this.myCellHTML},



        { title: ("rank_by_eva_group"), field: "CONFIRMER_RANK_BEFORE", editable: true,type: "", alignment: "center", cellclassname: this.cellClassNameCloseConfirmerRank, group1: this.$t('confirmer')},
        { title: ("confirmer_grade"), field: "CONFIRMER_GRADE", editable: false,type: "", alignment: "center", cellclassname: this.cellClassNameCloseConfirmerRank, group1: this.$t('confirmer')},
        { title: ("final_grade_before"), field: "F_GRADE_BEFORE", editable: false,type: "", alignment: "center", cellclassname: this.cellClassNameCloseConfirmerRank, group1: this.$t('confirmer'), visible: false},
        { title: ("adjust_grade"), field: "CONFIRMER_ADJ_GRADE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: lstConfirmerGradeAdjust }, alignment: "center", cellclassname: this.cellClassNameCloseConfirmerAdjust, group1: this.$t('confirmer'), visible: false},
        { title: ("adjust_comment"), field: "CONFIRMER_ADJ_COMMENT", editable: true,type: "", cellclassname: this.cellClassNameCloseConfirmerAdjust, group1: this.$t('confirmer')},

        
        { title: ("final_grade"), field: "FINAL_GRADE", editable: false,type: "", alignment: "center", visible: false},
        { title: ("kpi_grade"), field: "KPI_GRADE", editable: false,type: "", alignment: "center", cellclassname: this.cellClassName2, visible: false},
        { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstEvaStatus }},
       
        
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
          //{ title: ("seq" )     , field:"SEQ"        , editable: false  , type: "", width:50, fixed: true},
          { title: ("group_nm" )     , field:"GROUP_NM"        , editable: false  , type: "", width:100, fixed: true},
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

    cellClassName2(row, columnfield, value, rowdata) {

      if (rowdata.KPI_CHANGE_YN == "Y" || rowdata.KPI_CHANGE_YN == true) {
        return "cellChange1050100";
      }

      return this.cellClassStatus(rowdata);
    },

    cellClassNameCloseManager(row, columnfield, value, rowdata) {
      if (Number(rowdata.STATUS) >= 150) { //hr0102
        return "cellClosed1050100";
      }

      return this.cellClassStatus(rowdata);
    },

    cellClassNameCloseConfirmerRank(row, columnfield, value, rowdata) {
      if (Number(rowdata.STATUS) >= 165) { //hr0102
        return "cellClosed1050100";
      }

      return this.cellClassStatus(rowdata);
    },

    cellClassNameCloseConfirmerAdjust(row, columnfield, value, rowdata) {
        if (Number(rowdata.STATUS) >= 175) { //hr0102
          return "cellClosed1050100";
        }

      return this.cellClassStatus(rowdata);
    },

    async getEvaPeriodKPI(){
        this.dsoKPI.para = [this.selectedEvaPeriod, this.user.THR_ABEMP_PK];
        this.$refs.idGridKPI.onSearch(this.dsoKPI);
    },

    cellClick(data) {
        this.selectedKPI = data.data;
        this.getEvaPeriodKPIDetail();
    },

    async getEvaPeriodKPIDetail(){
        this.dsoKPIDetail.para = [this.selectedKPI.PK, this.user.THR_ABEMP_PK];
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

    async onSave(){
      this.dso.para = this.getParameter();
      await this.$refs.idGrid.onSave( this.dso );

      this.onCheckSave();
    },

    async getResult() {
      this.dsoGetResult.para = [this.selectedEvaPeriod, this.selectedEvaGroup, this.user.THR_ABEMP_PK]
      const result = await this._dsoCall(this.dsoGetResult, 'process', true);

      this.onSearch();
    },

    async clearResult(){
      let message = '';
      if(this.selectedEvaGroup == 'ALL') {
        message = this.$t('grade_and_adjust_grade_of_all_your_eva_group_will_be_clear_do_you_want_to_continue');
      } else {
        let selectedGroup = this.lstEvaGroup.find(q => q["PK"] == this.selectedEvaGroup);
        message = `${selectedGroup.NAME}: ${this.$t('grade_and_adjust_grade_will_be_clear_do_you_want_to_continue') }`;
      }

      await this.onProcessConfirm("CLEAR_RESULT", this.onClear, message);
    },

    async onClear(){
      this.dsoClearResult.para = [this.selectedEvaPeriod, this.selectedEvaGroup, this.user.THR_ABEMP_PK]
      const result = await this._dsoCall(this.dsoClearResult, 'process', true);

      this.onSearch();
    },

    async  confirmResult(){
      let message = '';
      if(this.selectedEvaGroup == 'ALL') {
        message = this.confirmAction == 'CONFIRM' ? 
                  this.$t('all_your_eva_group_will_be_confirmed_do_you_want_to_continue') : 
                  this.$t('all_your_eva_group_will_be_canceled_do_you_want_to_continue');
      } else {
        let selectedGroup = this.lstEvaGroup.find(q => q["PK"] == this.selectedEvaGroup);
        message = this.confirmAction == 'CONFIRM' ?  
                  `${selectedGroup.NAME}: ${this.$t('will_be_confirmed_do_you_want_to_continue') }` :
                  `${selectedGroup.NAME}: ${this.$t('will_be_canceled_do_you_want_to_continue') }` 
                  ;
      }

      await this.onProcessConfirm(this.confirmAction, this.onConfirm, message);
    },

    async onConfirm(){
      this.dsoConfirmCancel.para =  [this.selectedEvaPeriod, this.selectedEvaGroup, this.user.THR_ABEMP_PK, this.confirmAction];
      const result = await this._dsoCall(this.dsoConfirmCancel, 'process', true);

      this.onSearch();
    },


    async onCheckSave(){
      this.dsoCheckGetResult.para =  [this.selectedEvaPeriod, this.selectedEvaGroup];
      const result = await this._dsoCall(this.dsoCheckGetResult, 'process', false);

      if(result?.length > 0) {
        
        let flag = result[0].FLAG_SAVE;
        console.log( flag)

        if(flag == 'Y') {
          this.showNotification('warning', this.$t('Warning'), this.$t('please_get_result_for_change_grade'), 500);
        }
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