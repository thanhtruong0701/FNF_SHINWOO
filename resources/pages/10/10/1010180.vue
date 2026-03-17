<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold">

    <v-row no-gutters>
      <v-col cols="12">
        <v-btn-toggle dense
                      mandatory
                      :color="currentTheme"
                      v-model="selectedTab">
          <v-btn value="tab1">{{ $t('management') }}</v-btn>
          <v-btn value="tab2">{{ $t('history') }}</v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>

    <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'">
          <v-row align="center" class="px-2">
            <hr-basic-filter :records="rowNum" :buttons='button1'
                             @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete"></hr-basic-filter>
          </v-row>

          <v-row align="center" class="px-2">
            <v-col cols='12' lg='3' class='pr-1'>
              <v-select dense cache-items
                        hide-details outlined
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('regulation')"
                        :items="regulationKindList"
                        v-model="selectedRegulationKind"></v-select>
            </v-col>

            <v-col cols='12' lg='3' class='pl-1 pr-1'>
              <v-row no-gutters>
                <v-col cols="12" lg="6" class="pr-1">
                  <date-picker :defaultType='null' :outlined="true"
                               :label="$t('from_date')"
                               @returnValue="selectedFromDate = $event">
                  </date-picker>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <date-picker :defaultType='null' :outlined="true"
                               :label="$t('to_date')"
                               @returnValue="selectedToDate = $event">
                  </date-picker>
                </v-col>
              </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="text-right">
              <v-row no-gutters justify="center" align="center">
                <v-col cols="12" lg="6" class="pr-1">
                  <v-select dense cache-items
                            hide-details outlined
                            item-value="CODE"
                            item-text="NAME"
                            :label="$t('set_data')"
                            :items="setColumnList" v-model="selectedSetColumn">
                  </v-select>
                </v-col>

                <!-- SET VALUE TEXT-->
                <v-col cols="12" lg="5" class="pl-1" v-if="selectedSetColumn==='CONTRACT_TYPE'">
                  <v-select dense cache-items
                            hide-details outlined
                            item-value="CODE"
                            item-text="NAME"
                            :label="$t('set_data')"
                            :items="contractTypeGrid"
                            v-model="setColumnValue"></v-select>
                </v-col>

                <v-col cols="12" lg="5" class="pl-1 " v-else>
                  <v-checkbox large v-model="setColumnValue" value="Y" hide-details></v-checkbox>
                </v-col>

                <v-col cols="12" lg="1" class="pl-1">
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn icon tile color="#375875" large v-bind="attrs" v-on="on" @click='onSet'>
                        <v-icon large>mdi-arrow-down-box</v-icon>
                      </v-btn>
                    </template>
                    <span>Set</span>
                  </v-tooltip>

                </v-col>
              </v-row>
            </v-col>
            <v-col cols="12" lg="3" class="text-right">

            </v-col>
          </v-row>

          <v-row align="center" no-gutters>
            <v-col cols="12">
              <v-card outlined tile>
                <hr-grid ref='idGrid'
                               :editable="true" :multiselect='true'
                               :gridfilter='false' :height="limitHeight" @cellClick="selectedEmp"
                               :header="header1" @rownum="setRowNum">

                </hr-grid>
              </v-card>
            </v-col>
          </v-row>
        </v-card>


        <v-card outlined tile v-resize="onResize" v-show="selectedTab == 'tab2'">
          <v-row align="center" class="px-2">
            <hr-basic-filter :records="rowNum2" :buttons='button2'
                             @onsearch="onSearch2" @onsave="onSave2" @ondelete="onDelete2"></hr-basic-filter>
          </v-row>
          <v-row align="center" class="px-2">
            <v-col cols='12' lg='3' class='pr-1'>
              <v-select dense cache-items
                        hide-details outlined
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('regulation')"
                        :items="regulationKindList2"
                        v-model="selectedRegulationKind2"></v-select>
            </v-col>

            <v-col cols='12' lg='3' class='pl-1 pr-1'>
              <v-row no-gutters>
                <v-col cols="12" lg="6" class="pr-1">
                  <date-picker :defaultType='null' :outlined="true"
                               :label="$t('from_date')"
                               @returnValue="selectedFromDate2 = $event">
                  </date-picker>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <date-picker :defaultType='null' :outlined="true"
                               :label="$t('to_date')"
                               @returnValue="selectedToDate2 = $event">
                  </date-picker>
                </v-col>
              </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="text-right">

            </v-col>
          </v-row>
          <v-row align="center" no-gutters>
            <v-col cols="12">
              <v-card outlined tile>
                <hr-grid ref='idGrid2'
                               :editable="true" :multiselect='false'
                               :gridfilter='false' :height="limitHeight"
                               :header="header2" @rownum="setRowNum2">

                </hr-grid>
              </v-card>
            </v-col>
          </v-row>
        </v-card>



      </v-col>
    </v-row>
  </v-container>
</template>






<script>


  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import DatePicker from '@/components/control/DatePicker';
  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-grid': HRBasicGrid,
      'hr-basic-filter': HRBasicFilter,
      'date-picker': DatePicker,

    },

    data: () => ({
      selectedTab: undefined,
      selectedFromDate: '',
      selectedToDate: '',
      selectedFromDate2: '',
      selectedToDate2: '',

      regulationKindList: [], //HR0029
      regulationTypeList: [], //HR0119
      regulationKindGrid: [], //HR0029
      regulationTypeGrid: [], //HR0119

      regulationKindList2: [], //HR0029

      selectedRegulationKind: 'ALL',
      selectedRegulationType: 'ALL',

      selectedRegulationKind2: 'ALL',


      selectedSetColumn: 'CREATE_NEW',
      setColumnValue: '',


      companyList: [],
      rowNum: 0,
      rowNum2: 0,
      header1: [],
      header2: [],
      button1: ['search', 'save', 'delete'],
      button2: ['search'],

    }),

    watch: {
      selectedSetColumn(value) {
        if (value) {
          this.setColumnValue = "";
        }
      }
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;

      this.createHeader();
    },



    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 340 },

      setColumnList() {
        return [
          { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
        ]
      },
    },

    filters: {
      formatOrg(value, orgList) {
        let text = ''
        const found = orgList.find(item => item.PK === value)
        if (found) {
          text = found.TEXT.replace(/\./g, '')
        }
        return text
      }
    },

    methods: {

      async prepareCommonData() {

        let parentCodes = ["HR0029", "HR0119", "HR0006", "HR0019"];
        let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

        this.regulationKindGrid = listCommonCode[0];
        this.regulationTypeGrid = listCommonCode[1];
        this.salaryStandard = listCommonCode[2];
        this.allowanceList = listCommonCode[3];


        this.regulationKindList = JSON.parse(JSON.stringify(this.regulationKindGrid));
        this.regulationTypeList = JSON.parse(JSON.stringify(this.regulationTypeGrid));

        this.regulationKindList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });

      },

      async selectedEmp(data) {
        if (data) {
          //console.log(data);
          if (data.CREATE_NEW == "Y" && !data.checkCreate) {
            this.$refs.idGrid.changeValue(null, "REMARK", data.PK, true);
            this.$refs.idGrid.changeValue(null, "START_DT", data.PK, true);
            this.$refs.idGrid.changeValue(null, "END_DT", data.PK, true);
            this.$refs.idGrid.changeValue(null, "KIND", data.PK, true);
            this.$refs.idGrid.changeValue(null, "REG_TYPE", data.PK, true);
            this.$refs.idGrid.changeValue(null, "TEST_WEEKS", data.PK, true);
            this.$refs.idGrid.changeValue(null, "TEST_DATE", data.PK, true);
            this.$refs.idGrid.changeValue(null, "REG_HOURS", data.PK, true);
            data.checkCreate = true;
          }

        }
      },
      async createHeader() {
        await this.prepareCommonData();
        this.header1 = [
          { title: this.$t("org_nm"), field: "ORG_NM", type: "", width: 150 ,fixed:true},
          { title: this.$t("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true},
          { title: this.$t("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true},
          { title: this.$t("create_new"), field: "CREATE_NEW", type: "boolean", editable: true, fixed: true},
          { title: this.$t("regulation_kind"), field: "KIND", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.regulationKindGrid }, width: 150 },
          { title: this.$t("regulation_type"), field: "REG_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.regulationTypeGrid }, width: 150 },
          { title: this.$t("time"), field: "REG_HOURS", type: "", editable: true, width: 100 },
          { title: this.$t("test_weeks"), field: "TEST_WEEKS", type: "", editable: true, width: 100 },
          { title: this.$t("test_date/child_birth"), field: "TEST_DATE", type: "date", editable: true, width: 170 },
          { title: this.$t("start_dt"), field: "START_DT", type: "date", editable: true, width: 100 },
          { title: this.$t("end_dt"), field: "END_DT", type: "date", editable: true, width: 100 },
          { title: this.$t("register_date"), field: "REGISTER_DATE", type: "date", editable: false, width: 100 },
          { title: this.$t("register_times"), field: "REGISTER_TIMES", type: "", editable: false, width: 100 },
          { title: this.$t("remark"), field: "REMARK", type: "", editable: true, width: 150 },
        ];

        this.header2 = [
          { title: this.$t("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
          { title: this.$t("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
          { title: this.$t("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true },
          { title: this.$t("regulation_kind"), field: "KIND", type: "", editable: false, width: 150 },
          { title: this.$t("regulation_type"), field: "REG_TYPE", type: "", editable: false, width: 150 },
          { title: this.$t("time"), field: "REG_HOURS", type: "", editable: false, width: 100 },
          { title: this.$t("test_weeks"), field: "TEST_WEEKS", type: "", editable: false, width: 100 },
          { title: this.$t("test_date/child_birth"), field: "TEST_DATE", type: "date", editable: false, width: 170 },
          { title: this.$t("start_dt"), field: "START_DT", type: "date", editable: false, width: 100 },
          { title: this.$t("end_dt"), field: "END_DT", type: "date", editable: false, width: 100 },
          { title: this.$t("register_date"), field: "REGISTER_DATE", type: "date", editable: false, width: 100 },
          { title: this.$t("register_times"), field: "REGISTER_TIMES", type: "", editable: false, width: 100 },
          { title: this.$t("remark"), field: "REMARK", type: "", editable: false, width: 150 },
        ];
      },

      //setRowNum(value) {
      //  this.rowNum = value;
      //},

      //tab 1 process===================================================================
      //================================================================================
      onSet() {
        let setValue = this.setColumnValue;
        this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
      },

      async onSearch(p_search) {
        let pa = p_search;
        pa.push(this.selectedRegulationKind);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));
        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010080_REGULATION',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
      },


      onDelete(p_search) {
        let pa = p_search;
        pa.push(this.selectedRegulationKind);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010080_REGULATION',
          updpro: 'HR_UPD_1010080_REGULATION',
          para: pa,
          elname: [
            "_rowstatus", 'PK', "THR_EMP_PK","THR_REGULATION_PK", "CREATE_NEW", "KIND", "REG_TYPE", "REG_HOURS", "TEST_WEEKS", "TEST_DATE", "START_DT", "END_DT","REMARK"
          ]
        };

        this.$refs.idGrid.onDelete(dso);
      },

      async onSave(p_search) {

        let pa = p_search;
        pa.push(this.selectedRegulationKind);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010080_REGULATION',
          updpro: 'HR_UPD_1010080_REGULATION',
          para: pa,
          elname: [
            "_rowstatus", 'PK', "THR_EMP_PK", "THR_REGULATION_PK", "CREATE_NEW", "KIND", "REG_TYPE", "REG_HOURS", "TEST_WEEKS", "TEST_DATE", "START_DT", "END_DT", "REMARK"
          ],
           requirecol: [
             "KIND", "REG_TYPE", "REG_HOURS" , "START_DT", "END_DT"
          ]
        };

        this.$refs.idGrid.onSave(dso);
      },

      //tab 2 process===================================================================
      //================================================================================

      async onSearch2(p_search) {
        let pa = p_search;
        pa.push(this.selectedRegulationKind2);
        pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));
        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010080_REGULATION_HIS',
          para: pa
        }

        this.$refs.idGrid2.onSearch(dso);
      },

      async onSave2(p_search) {
      },
       async onDelete2(p_search) {
      },


      //setRowNum2(value) {
      //  this.rowNum2 = value;
      //},



    }
  }
</script>
