<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <BaseTabs>
        <BaseTab :name="$t('management')">
          <hr-basic-filter :buttons='button1'
            @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete"
            @onReport2="onReport1"
            :menu_cd="'1011080'"
            :tab_id="'MANAGEMENT'"
            @orgchanged="orgchanged" @bizchanged="bizchanged"
          ></hr-basic-filter>

          <v-row no-gutters class="px-2 py-0" justify="center" align="center">
            <v-col cols="12" lg="3" class="px-1 py-1">
              <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('regulation')" :lstData="regulationKindList" v-model="selectedRegulationKind"></BaseSelect>
            </v-col>
            <v-col cols="12" lg="3" class="px-0 py-0">
              <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('regulation')" :lstData="regulationTypeList" v-model="selectedRegulationType"></BaseSelect>
            </v-col>
            <v-col cols="12" lg="3" class="px-0 py-0">
              <v-row no-gutters>
                <v-col cols="12" md="6"  class="px-1 py-1">
                  <BaseDatePicker null v-model="selectedFromDate" outlined  :label="$t('from')"  ></BaseDatePicker>
                </v-col>
                <v-col cols="12" md="6"  class="px-1 py-1">
                  <BaseDatePicker null v-model="selectedToDate" outlined  :label="$t('to')" ></BaseDatePicker>
                </v-col>
              </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
              <v-row no-gutters justify="start" align="center">
                <v-col cols="12" md="5" class="px-1 py-1">
                  <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setColumnList" v-model="selectedSetColumn"></BaseSelect>
                </v-col>
                <!-- SET VALUE TEXT-->
                <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn=='KIND'" >
                  <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_value')" :lstData="regulationKindListSet" v-model="setColumnValue"></BaseSelect>
                </v-col>
                <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn=='REG_TYPE'" >
                  <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_value')" :lstData="regulationTypeListSet" v-model="setColumnValue"></BaseSelect>
                </v-col>
                <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn=='REG_HOURS'" >
                  <BaseInput outlined  :label="$t('set_value')" v-model="setColumnValue" number="2" ></BaseInput>
                </v-col>
                <v-col cols="12" md="1" class="px-1 py-1" v-if="selectedSetColumn=='CREATE_NEW'" >
                  <BaseCheckbox v-model="setColumnValue"  true-value="Y" false-value="N" />
                </v-col>
                <v-col cols="12" md="1" class="px-1 py-1" >
                  <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" />
                </v-col>
              </v-row>
            </v-col>
            
          </v-row>
          <BaseGridView ref='idGrid' 
            :headertype="1" :header="header1"
            :editable="true" :height="limitHeight" 
            @row-updated="cellChanged" @cell-changed="cellChanged"
            
          >
          </BaseGridView>
        </BaseTab>

        <BaseTab :name="$t('history')">
          <hr-basic-filter :buttons='["search"]'
            @onsearch="onSearch2" 
            @orgchanged="orgchanged2" @bizchanged="bizchanged2"
            @onReport2="onReport2"
            :menu_cd="'1011080'"
            :tab_id="'HISTORY'"
          ></hr-basic-filter>

          <v-row no-gutters class="px-2 py-0" justify="start" align="center">
            <v-col cols="12" lg="3" class="px-1 py-1">
              <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('regulation')" :lstData="regulationKindList2" v-model="selectedRegulationKind2"></BaseSelect>
            </v-col>
            <v-col cols="12" lg="3" class="px-0 py-0">
              <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('regulation')" :lstData="regulationTypeList2" v-model="selectedRegulationType2"></BaseSelect>
            </v-col>
            <v-col cols="12" lg="3" class="px-0 py-0">
              <v-row no-gutters>
                <v-col cols="12" md="6"  class="px-1 py-1">
                  <BaseDatePicker null v-model="selectedFromDate2" outlined  :label="$t('from')"  ></BaseDatePicker>
                </v-col>
                <v-col cols="12" md="6"  class="px-1 py-1">
                  <BaseDatePicker null v-model="selectedToDate2" outlined  :label="$t('to')" ></BaseDatePicker>
                </v-col>
              </v-row>
            </v-col>
          </v-row>

          <BaseGridView ref='idGrid2' 
            @onsearch="onSearch2"
            :headertype="1" :header="header2"
            :editable="false" :height="limitHeight" 
          >
          </BaseGridView>

        </BaseTab>
      
      </BaseTabs>
    </v-container>
</template>

<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';

export default {
  layout: 'default',
  middleware: 'user',

  components: { 
    'hr-basic-filter' :HRBasicFilter ,
  },

  data: () => ({
    selectedCompany: null,
    selectedCompany2: null,
    selectedBizPLace:[],
    selectedBizPLace2:[],

    button1: ['search', 'save', 'delete'],
    header1: [],
    header2: [],
    regulationKindList: [], //HR0029
    regulationKindList2: [], //HR0029
    regulationTypeList: [], //HR0119
    regulationTypeList2: [], //HR0119
    regulationKindGrid: [], //HR0029
    regulationKindGrid2: [], //HR0029
    regulationTypeGrid: [], //HR0119
    regulationTypeGrid2: [], //HR0119
    regulationKindListSet: [], //HR0029
    regulationTypeListSet: [], //HR0029

    selectedFromDate: null,
    selectedToDate: null,
    selectedFromDate2: null,
    selectedToDate2: null,
    selectedRegulationKind: 'ALL',
    selectedRegulationKind2: 'ALL',
    selectedRegulationType: 'ALL',
    selectedRegulationType2: 'ALL',
    selectedRegulationKindSet: '',
    selectedRegulationTypeSet: '',
    selectedSetColumn: 'CREATE_NEW',
    setColumnValue: null,

    dso: {
      type: 'grid',
      selpro: 'HR_SEL_1011080_REGULATION',
      updpro: 'HR_UPD_1011080_REGULATION',
      elname: [
          "_rowstatus", "THR_EMP_PK", "THR_REGULATION_PK", "CREATE_NEW", "KIND", "REG_TYPE", "REG_HOURS", "TEST_WEEKS", "TEST_DATE", "START_DT", "END_DT", "REMARK"
      ],
      requirecol: [ "KIND", "REG_TYPE", "REG_HOURS"  ]
    },
    dsoHis: {
      type: 'grid',
      selpro: 'HR_SEL_1011080_REGULATION_HIS',
    }
  }),

  computed:
  {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() { return this.windowHeight - 300 },
    setColumnList() {
      return [
        { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
        { CODE: 'KIND', NAME: this.$t('REG_KIND') },
        { CODE: 'REG_TYPE', NAME: this.$t('REG_TYPE') },
        { CODE: 'REG_HOURS', NAME: this.$t('REG_HOURS') },
      ]
    },
  },
  created() {
    // this.selectedCompany = this.user.TCO_COMPANY_PK;
    // this.selectedCompany2 = this.user.TCO_COMPANY_PK;
    // this.createHeader();
    // this.createHeader2()
   
    this.reportjs = require("./js/1011080.js");
    if(!!this.reportjs) {
        Object.assign(this, this.reportjs.default);
    }
  },
  watch: {
    selectedSetColumn(value) {
      this.setColumnValue = null;
    }
  },

  methods:{

    async orgchanged(org_pk, org) {
      if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
          this.selectedCompany = org["TCO_COMPANY_PK"];
          await this.getDynamicData();
          await this.createHeader();
          this.$refs.idGrid.Clear();
      }
    },

    async bizchanged(biz) {
      this.selectedBizPLace = [...biz];
      try {
        await this.getDynamicData();
        await this.createHeader();
        this.$refs.idGrid.Clear();
      } catch {}
    },

    async orgchanged2(org_pk, org) {
      if (this.selectedCompany2 != org["TCO_COMPANY_PK"]) {
          this.selectedCompany2 = org["TCO_COMPANY_PK"];
          await this.getDynamicData2();
          await this.createHeader2();
          this.$refs.idGrid2.Clear();
      }
    },

    async bizchanged2(biz) {
      this.selectedBizPLace2 = [...biz];
      try {
        await this.getDynamicData2();
        await this.createHeader2();
        this.$refs.idGrid2.Clear();
      } catch {}
    },

    async getDynamicData(){
      let parentCodes = ["HR0029", "HR0119", "HR0006", "HR0019"];
      let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany, false, this.selectedBizPLace ? this.selectedBizPLace.join(',') : '');

      this.regulationKindGrid = listCommonCode[0];
      this.regulationTypeGrid = listCommonCode[1];
      this.regulationKindListSet = listCommonCode[0];
      this.regulationTypeListSet = listCommonCode[1];

      this.regulationKindList = JSON.parse(JSON.stringify(this.regulationKindGrid));
      this.regulationTypeList = JSON.parse(JSON.stringify(this.regulationTypeGrid));
      this.regulationKindList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
      this.regulationTypeList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
    },
    
    async getDynamicData2(){
      let parentCodes = ["HR0029", "HR0119", "HR0006", "HR0019"];
      let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany2, false, this.selectedBizPLace2 ? this.selectedBizPLace2.join(',') : '');

      this.regulationKindGrid2 = listCommonCode[0];
      this.regulationTypeGrid2 = listCommonCode[1];

      this.regulationKindList2 = JSON.parse(JSON.stringify(this.regulationKindGrid2));
      this.regulationTypeList2 = JSON.parse(JSON.stringify(this.regulationTypeGrid2));
      this.regulationKindList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
      this.regulationTypeList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
    },

    createHeader(){
      this.header1 = [
        { title: ("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
        { title: ("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
        { title: ("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true },
        { title: ("create_new"), field: "CREATE_NEW", type: "boolean", editable: true, fixed: true },
        { title: ("regulation_kind"), field: "KIND", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.regulationKindGrid }, width: 150 },
        { title: ("regulation_type"), field: "REG_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.regulationTypeGrid }, width: 150 },
        { title: ("reg_hours"), field: "REG_HOURS", type: "number", editable: true, width: 100 },
        { title: ("test_weeks"), field: "TEST_WEEKS", type: "", editable: true, width: 100 },
        { title: ("test_date/child_birth"), field: "TEST_DATE", type: "date", editable: true, width: 170 },
        { title: ("start_dt"), field: "START_DT", type: "date", editable: true, width: 100 },
        { title: ("end_dt"), field: "END_DT", type: "date", editable: true, width: 100 },
        { title: ("register_date"), field: "REGISTER_DATE", type: "date", editable: false, width: 100 },
        { title: ("register_times"), field: "REGISTER_TIMES", type: "number", editable: false, width: 100 },
        { title: ("remark"), field: "REMARK", type: "", editable: true, width: 150 },
      ];
    },

    createHeader2(){
      this.header2 = [
        { title: ("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
        { title: ("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
        { title: ("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true },
        { title: ("regulation_kind"), field: "KIND", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.regulationKindGrid }, width: 150 },
        { title: ("regulation_type"), field: "REG_TYPE", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.regulationTypeGrid }, width: 150 },
        { title: ("reg_hours"), field: "REG_HOURS", type: "number", editable: false, width: 100 },
        { title: ("test_weeks"), field: "TEST_WEEKS", type: "", editable: false, width: 100 },
        { title: ("test_date/child_birth"), field: "TEST_DATE", type: "date", editable: false, width: 170 },
        { title: ("start_dt"), field: "START_DT", type: "date", editable: false, width: 100 },
        { title: ("end_dt"), field: "END_DT", type: "date", editable: false, width: 100 },
        { title: ("register_date"), field: "REGISTER_DATE", type: "date", editable: false, width: 100 },
        { title: ("register_times"), field: "REGISTER_TIMES", type: "number", editable: false, width: 100 },
        { title: ("remark"), field: "REMARK", type: "", editable: false, width: 150 },
      ];
    },

    onSet() {
      //debugger;
      let setValue = this.setColumnValue;
      this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
    },

    cellChanged(args, rowData) {
      let column = args.datafield;
      let rowIdx = args.rowindex;
      if(column == "CREATE_NEW" && rowData.CREATE_NEW == "Y" ) {
        this.$refs.idGrid.onSet("REMARK", null, true, rowIdx);
        this.$refs.idGrid.onSet("START_DT", null, true, rowIdx);
        this.$refs.idGrid.onSet("END_DT", null, true, rowIdx);
        this.$refs.idGrid.onSet("KIND", null, true, rowIdx);
        this.$refs.idGrid.onSet("REG_TYPE", null, true, rowIdx);
        this.$refs.idGrid.onSet("TEST_WEEKS", null, true, rowIdx);
        this.$refs.idGrid.onSet("TEST_DATE", null, true, rowIdx);
        this.$refs.idGrid.onSet("REG_HOURS", null, true, rowIdx);
      }
    },

    getParameters(p_search){
      let pa = [...p_search];
      pa.push(this.selectedRegulationKind);
      pa.push(this.selectedRegulationType);
      pa.push(this.selectedFromDate);
      pa.push(this.selectedToDate);

      return pa;
    },

    async onSearch(p_search) {
      this.dso.para = this.getParameters(p_search);
      await this.$refs.idGrid.onSearch(this.dso);
    },

    async onDelete(p_search) {
      this.dso.para = this.getParameters(p_search);
      await this.$refs.idGrid.onDelete(this.dso);
    },

    async onSave(p_search) {
      this.dso.para = this.getParameters(p_search);
      await this.$refs.idGrid.onSave(this.dso);
    },
    async onReport1(reportInfo, p_search) {
        await this.print(this, reportInfo, p_search);
    },
    async onSearch2(p_search) {
      let pa = [...p_search];
      pa.push(this.selectedRegulationKind2);
      pa.push(this.selectedRegulationType2);
      pa.push(this.selectedFromDate2);
      pa.push(this.selectedToDate2);

      this.dsoHis.para = pa;
      await this.$refs.idGrid2.onSearch(this.dsoHis);
    },
    async onReport2(reportInfo, p_search) {
        await this.prin2(this, reportInfo, p_search);
    },
  }
}
</script>