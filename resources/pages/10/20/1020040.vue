<template>
  <v-container fluid class="px-0 pt-0">

    <v-row no-gutters>
      <v-col cols="12">
        <v-btn-toggle dense
                      mandatory
                      :color="currentTheme"
                      v-model="selectedTab">
          <v-btn value="tab1">{{ $t('annual_leave') }}</v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>


    <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'">
          <v-row align="center" class="px-2">
            <hr-basic-filter :records="rowNum" :buttons='button1'
                             @onsearch="onSearch" @onsave="onSave"></hr-basic-filter>
          </v-row>

          <v-row align="center" class="px-2">
            <v-col cols='12' lg='3' class='pr-1'>
              <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonth = $event" ></date-picker>
            </v-col>
            <v-col cols='12' lg='3' class='pl-1 pr-1'>
              <v-row no-gutters>
                <v-col cols="12" lg="6" class="pr-1">
                  <date-picker :outlined="true" :label="$t('join_from')" @returnValue="selectedFromDate = $event" :defaultType='null'></date-picker>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <date-picker :outlined="true" :label="$t('join_to')" @returnValue="selectedToDate = $event" :defaultType='null'></date-picker>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols='12' lg='3' class='pl-1 pr-1'>
              <v-row no-gutters>
                <v-col cols="12" lg="6" class="pr-1">
                  <date-picker :outlined="true" :label="$t('left_from')" @returnValue="selectedFromDate12 = $event" :defaultType='null'></date-picker>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <date-picker :outlined="true" :label="$t('left_to')" @returnValue="selectedToDate12 = $event" :defaultType='null'></date-picker>
                </v-col>
              </v-row>
            </v-col>
          </v-row>

          <v-row align="center" no-gutters>
            <v-col cols="12">
              <v-card outlined tile>
                <hr-grid ref='idGrid'
                               :editable="true"
                               :gridfilter='false' :height="limitHeight"
                               :header="header1" @rownum="setRowNum"></hr-grid>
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
      selectedTab: 'tab1',
      employeeDialog: false,
      commonCodeDialog: false,


      //TAB1--------------------------------
      header1: [],
      rowNum: 0,
      selectedCompany: '',
      workingDataRow: '',
      button1: ['search', 'save'],
      selectedMonth: new Date().toISOString().substr(0, 7),
      selectedFromDate: '',
      selectedToDate: "",
      selectedFromDate12: '',
      selectedToDate12: "",
    }),

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },

    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;

      this.createHeader();
    },



    methods: {

      async prepareCommonData() {


      },

      async createHeader() {

        await this.prepareCommonData();

        this.header1 = [
          { title: this.$t("pay_yn"), field: "PAY_YN", type: "boolean", editable: true, width: 70 },
          { title: this.$t("organization"), field: "ORGANIZATION", type: "" },
          { title: this.$t("emp_id"), field: "EMP_ID", type: "" },
          { title: this.$t("full_name"), field: "FULL_NAME", type: "", width: 250 },
          { title: this.$t("join_dt"), field: "JOIN_DT", type: "date" },

          { title: this.$t("ale_last_year"), field: "ALE_LAST_YEAR", editable: false, type: "number" },
          { title: this.$t("annual_leave_days_in_year"), field: "ANNUAL_LEAVE_DAYS_IN_YEAR", editable: true, type: "number" },
          //{ title: this.$t("ale_adjust"), field: "ALE_ADJUST", editable: true, type: "number" },
          { title: this.$t("al_real"), field: "AL_REAL", editable: false, type: "number" },
          { title: this.$t("used"), field: "USED", editable: false, type: "number" },
          { title: this.$t("unused"), field: "UNUSED", editable: false, type: "number" },
          { title: this.$t("unused_in_year"), field: "UNUSED_IN_YEAR", editable: false, type: "number" },
          { title: this.$t("unpay"), field: "UNPAY", editable: false, type: "number" },
          { title: this.$t("mon01"), field: "MON01", editable: false, type: "number" },
          { title: this.$t("mon02"), field: "MON02", editable: false, type: "number" },
          { title: this.$t("mon03"), field: "MON03", editable: false, type: "number" },
          { title: this.$t("mon04"), field: "MON04", editable: false, type: "number" },
          { title: this.$t("mon05"), field: "MON05", editable: false, type: "number" },
          { title: this.$t("mon06"), field: "MON06", editable: false, type: "number" },
          { title: this.$t("mon07"), field: "MON07", editable: false, type: "number" },
          { title: this.$t("mon08"), field: "MON08", editable: false, type: "number" },
          { title: this.$t("mon09"), field: "MON09", editable: false, type: "number" },
          { title: this.$t("mon10"), field: "MON10", editable: false, type: "number" },
          { title: this.$t("mon11"), field: "MON11", editable: false, type: "number" },
          { title: this.$t("mon12"), field: "MON12", editable: false, type: "number" },
        ];

      },

      async onSearch(p_search) {

        let pa = p_search;
        pa.push(this.selectedMonth.replace(/[^0-9]/g, ''));
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedFromDate12.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate12.replace(/[^0-9]/g, ''));


        const dso = {
          type: 'grid',
          selpro: 'HR_sel_1020040_ALE',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
      },


      async onSave(p_search) {
        let pa = p_search;
        pa.push(this.selectedMonth.replace(/[^0-9]/g, ''));
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedFromDate12.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate12.replace(/[^0-9]/g, ''));

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1020040_ale',
          updpro: 'hr_upd_1020040_ale',
          para: pa,
          elname: [
            "_rowstatus", 'THR_EMP_PK', 'PAY_YN', 'ANNUAL_LEAVE_DAYS_IN_YEAR', 'ALE_ADJUST','MONTH'
          ],
        }

        this.$refs.idGrid.onSave(dso);

      },

      setRowNum(value) {
        this.rowNum = value;
      },


    }


  }
</script>
