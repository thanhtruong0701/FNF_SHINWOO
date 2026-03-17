<template>
<v-container fluid class="py-0">
  <v-row dense>
      <v-col md="12">
        <v-row dense>
          <v-col md="2">
            <BaseDatePicker outlined start :label="$t('mod_form_dt')" v-model="modelSearch.MOD_FR_DT" />
          </v-col>
          <v-col md="2">
            <BaseDatePicker outlined today :label="$t('mod_to_dt')" v-model="modelSearch.MOD_TO_DT" />
          </v-col>
          <v-col md="3">
            <BaseInput outlined :label="$t('mod_by')" v-model="modelSearch.MOD_BY"/>
          </v-col>
          <v-col md="4">
            <BaseInput outlined :label="$t('code')" v-model="modelSearch.CODE"/>
          </v-col>
          <v-col md="1" class="d-flex justify-end">
            <BaseButton icon_type="search" @onclick="onClick('search')"/>
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="12">
            <BaseTabs>
              <BaseTab :name="$t('access_time_zone')">
                <BaseGridView
                  ref='grdData1'
                  :setting="true"
                  :height="450"
                  :header="headerList.grdData1"
                  sel_procedure="hr_sel_1110045_tab4_1_nocache"
                  :filter_paras="[
                    modelSearch.MOD_FR_DT,
                    modelSearch.MOD_TO_DT,
                    modelSearch.MOD_BY,
                    modelSearch.CODE,
                  ]"
                />
              </BaseTab>
              <BaseTab :name="$t('access_time')">
                <BaseGridView
                  ref='grdData2'
                  :setting="true"
                  :height="450"
                  :header="headerList.grdData2"
                  sel_procedure="hr_sel_1110045_tab4_2_nocache"
                  :filter_paras="[
                    modelSearch.MOD_FR_DT,
                    modelSearch.MOD_TO_DT,
                    modelSearch.MOD_BY,
                    modelSearch.CODE,
                  ]"
                />
              </BaseTab>
              <BaseTab :name="$t('access_time_group')">
                <BaseGridView
                  ref='grdData3'
                  :setting="true"
                  :height="450"
                  :header="headerList.grdData3"
                  sel_procedure="hr_sel_1110045_tab4_3_nocache"
                  :filter_paras="[
                    modelSearch.MOD_FR_DT,
                    modelSearch.MOD_TO_DT,
                    modelSearch.MOD_BY,
                    modelSearch.CODE,
                  ]"
                />
              </BaseTab>
            </BaseTabs>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
  },
  data: () => ({
    headerList:{
      grdData1: [],
      grdData2: [],
      grdData3: [],
    },
    modelSearch:{
      MOD_FR_DT: null,
      MOD_TO_DT: null,
      MOD_BY: null,
      CODE: null,
    },
    dataGridList:{
      companyList: [],
      branchCodeList: [],
      timeZoneList: [],
      accessTimeCodeList: [],
    },
  }),
  async created() {
    await this.initDataList();
    // await this.initHeaderList();
  },
  mounted() {
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "search":
          this.$refs.grdData1.loadData();
          this.$refs.grdData2.loadData();
          this.$refs.grdData3.loadData();
          break;
      }
    },

    cellClassName1(row, columnfield, value, rowdata) {
      if (rowdata.ACTION == "i") {
        return "cellInsert";
      }
      else if (rowdata.ACTION == "d") {
        return "cellDelete";
      }
      else {
        if((rowdata.START_HH_MOD_YN == "Y" && (columnfield == "START_HH_OLD" || columnfield == "START_HH_NEW"))
        || (rowdata.START_MI_MOD_YN == "Y" && (columnfield == "START_MI_OLD" || columnfield == "START_MI_NEW"))
        || (rowdata.END_HH_MOD_YN == "Y" && (columnfield == "END_HH_OLD" || columnfield == "END_HH_NEW"))
        || (rowdata.END_MI_MOD_YN == "Y" && (columnfield == "END_MI_OLD" || columnfield == "END_MI_NEW"))) {
          return "cellUpdate";
        }
      }
      return;
    },

    cellClassName2(row, columnfield, value, rowdata) {
      if (rowdata.ACTION == "i") {
        return "cellInsert";
      }
      else if (rowdata.ACTION == "d") {
        return "cellDelete";
      }
      else {
        if((rowdata.TCO_COMPANY_PK_MOD_YN == "Y" && (columnfield == "TCO_COMPANY_PK_OLD" || columnfield == "TCO_COMPANY_PK_NEW"))
        || (rowdata.BRANCH_CODE_MOD_YN == "Y" && (columnfield == "BRANCH_CODE_OLD" || columnfield == "BRANCH_CODE_NEW"))
        || (rowdata.NAME_MOD_YN == "Y" && (columnfield == "NAME_OLD" || columnfield == "NAME_NEW"))
        || (rowdata.MON_ZONE_MOD_YN == "Y" && (columnfield == "MON_ZONE_OLD" || columnfield == "MON_ZONE_NEW"))
        || (rowdata.TUE_ZONE_MOD_YN == "Y" && (columnfield == "TUE_ZONE_OLD" || columnfield == "TUE_ZONE_NEW"))
        || (rowdata.WED_ZONE_MOD_YN == "Y" && (columnfield == "WED_ZONE_OLD" || columnfield == "WED_ZONE_NEW"))
        || (rowdata.THU_ZONE_MOD_YN == "Y" && (columnfield == "THU_ZONE_OLD" || columnfield == "THU_ZONE_NEW"))
        || (rowdata.FRI_ZONE_MOD_YN == "Y" && (columnfield == "FRI_ZONE_OLD" || columnfield == "FRI_ZONE_NEW"))
        || (rowdata.SAT_ZONE_MOD_YN == "Y" && (columnfield == "SAT_ZONE_OLD" || columnfield == "SAT_ZONE_NEW"))
        || (rowdata.SUN_ZONE_MOD_YN == "Y" && (columnfield == "SUN_ZONE_OLD" || columnfield == "SUN_ZONE_NEW"))) {
          return "cellUpdate";
        }
      }
      return;
    },

    cellClassName3(row, columnfield, value, rowdata) {
      if (rowdata.ACTION == "i") {
        return "cellInsert";
      }
      else if (rowdata.ACTION == "d") {
        return "cellDelete";
      }
      else {
        if((rowdata.GROUP_CODE_MOD_YN == "Y" && (columnfield == "GROUP_CODE_OLD" || columnfield == "GROUP_CODE"))
        || (rowdata.ACCESS_TIME_CODE_MOD_YN == "Y" && (columnfield == "ACCESS_TIME_CODE_OLD" || columnfield == "ACCESS_TIME_CODE_NEW"))
        || (rowdata.ACCESS_TIME_CODE_2_MOD_YN == "Y" && (columnfield == "ACCESS_TIME_CODE_2_OLD" || columnfield == "ACCESS_TIME_CODE_2_NEW"))
        || (rowdata.ACCESS_TIME_CODE_3_MOD_YN == "Y" && (columnfield == "ACCESS_TIME_CODE_3_OLD" || columnfield == "ACCESS_TIME_CODE_3_NEW"))
        || (rowdata.ACCESS_TIME_CODE_4_MOD_YN == "Y" && (columnfield == "ACCESS_TIME_CODE_4_OLD" || columnfield == "ACCESS_TIME_CODE_4_NEW"))
        || (rowdata.USE_YN_MOD_YN == "Y" && (columnfield == "USE_YN_OLD" || columnfield == "USE_YN_NEW"))
        || (rowdata.FROM_DT_MOD_YN == "Y" && (columnfield == "USE_YN_OLD" || columnfield == "USE_YN_NEW"))
        || (rowdata.TO_DT_MOD_YN == "Y" && (columnfield == "TO_DT_OLD" || columnfield == "TO_DT_NEW"))) {
          return "cellUpdate";
        }
      }
      return;
    },

    async initDataList(){
      const companyList = await this._getCompany();
      const commoncode = await this._getCommonCode2(["HR0217"], this.user.TCO_COMPANY_PK);
      
      this.dataGridList.companyList = [...companyList];
      this.dataGridList.branchCodeList = [...commoncode[0]];//HR0217
      this.dataGridList.timeZoneList = await this._getDataList("SP_LST_1110045_NOCACHE", ["TIME_ZONE"]);
      this.dataGridList.accessTimeCodeList = await this._getDataList("SP_LST_1110045_NOCACHE", ["ACCESS_TIME_CODE"]);

      this.initHeaderList();
    },

    async initHeaderList(){
      this.headerList.grdData1 = 
      [
        {
          dataField: 'CRT_BY',
          caption: this.$t('crt_by'),
          cellclassname: this.cellClassName1,
        },
        {
          dataField: 'CRT_DT',
          caption: this.$t('crt_date'),
          cellclassname: this.cellClassName1,
        },
        {
          dataField: 'MOD_BY',
          caption: this.$t('mod_by'),
          cellclassname: this.cellClassName1,
        },
        {
          dataField: 'MOD_DT',
          caption: this.$t('mod_date'),
          cellclassname: this.cellClassName1,
        },
        {
          dataField: 'ZONE_CODE',
          caption: this.$t('zone_code'),
          alignment: "center",
          cellclassname: this.cellClassName1,
        },
        {
          caption: this.$t('old'),
          columns: [
            {
              caption: this.$t('start'),
              columns: [{
                  dataField: 'START_HH_OLD',
                  caption: this.$t('hh'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
                {
                  dataField: 'START_MI_OLD',
                  caption: this.$t('mi'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
              ]
            },
            {
              caption: this.$t('end'),
              columns: [{
                  dataField: 'END_HH_OLD',
                  caption: this.$t('hh'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
                {
                  dataField: 'END_MI_OLD',
                  caption: this.$t('mi'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
              ]
            },
          ]
        },
        {
          caption: this.$t('new'),
          columns: [
            {
              caption: this.$t('start'),
              columns: [{
                  dataField: 'START_HH_NEW',
                  caption: this.$t('hh'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
                {
                  dataField: 'START_MI_NEW',
                  caption: this.$t('mi'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
              ]
            },
            {
              caption: this.$t('end'),
              columns: [{
                  dataField: 'END_HH_NEW',
                  caption: this.$t('hh'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
                {
                  dataField: 'END_MI_NEW',
                  caption: this.$t('mi'),
                  formatFloat: 0,
                  alignment: "center",
                  cellclassname: this.cellClassName1,
                },
              ]
            },
          ]
        },
      ];

      this.headerList.grdData2 = 
      [
        {
          dataField: 'CRT_BY',
          caption: this.$t('crt_by'),
          cellclassname: this.cellClassName2,
        },
        {
          dataField: 'CRT_DT',
          caption: this.$t('crt_date'),
          cellclassname: this.cellClassName2,
        },
        {
          dataField: 'MOD_BY',
          caption: this.$t('mod_by'),
          cellclassname: this.cellClassName2,
        },
        {
          dataField: 'MOD_DT',
          caption: this.$t('mod_date'),
          cellclassname: this.cellClassName2,
        },
        {
          dataField: 'CODE',
          caption: this.$t('code'),
          cellclassname: this.cellClassName2,
        },
        {
          caption: this.$t('old'),
          columns: [
            {
              dataField: 'TCO_COMPANY_PK_OLD',
              caption: this.$t('company'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'TEXT',
                valueExpr: 'PK',
                dataSource: this.dataGridList.companyList,
              },
            },
            {
              dataField: 'BRANCH_CODE_OLD',
              caption: this.$t('branch_code'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.branchCodeList,
              },
            },
            {
              dataField: 'NAME_OLD',
              caption: this.$t('name'),
              cellclassname: this.cellClassName2,
            },
            {
              dataField: 'MON_ZONE_OLD',
              caption: this.$t('monday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'TUE_ZONE_OLD',
              caption: this.$t('tuesday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'WED_ZONE_OLD',
              caption: this.$t('wednesday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'THU_ZONE_OLD',
              caption: this.$t('thursday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'FRI_ZONE_OLD',
              caption: this.$t('friday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'SAT_ZONE_OLD',
              caption: this.$t('saturday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'SUN_ZONE_OLD',
              caption: this.$t('sunday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
          ],
        },
        {
          caption: this.$t('new'),
          columns: [
            {
              dataField: 'TCO_COMPANY_PK_NEW',
              caption: this.$t('company'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'TEXT',
                valueExpr: 'PK',
                dataSource: this.dataGridList.companyList,
              },
            },
            {
              dataField: 'BRANCH_CODE_NEW',
              caption: this.$t('branch_code'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.branchCodeList,
              },
            },
            {
              dataField: 'NAME_NEW',
              caption: this.$t('name'),
              cellclassname: this.cellClassName2,
            },
            {
              dataField: 'MON_ZONE_NEW',
              caption: this.$t('monday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'TUE_ZONE_NEW',
              caption: this.$t('tuesday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'WED_ZONE_NEW',
              caption: this.$t('wednesday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'THU_ZONE_NEW',
              caption: this.$t('thursday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'FRI_ZONE_NEW',
              caption: this.$t('friday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'SAT_ZONE_NEW',
              caption: this.$t('saturday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
            {
              dataField: 'SUN_ZONE_NEW',
              caption: this.$t('sunday'),
              cellclassname: this.cellClassName2,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.timeZoneList,
              },
            },
          ],
        },
      ];

      this.headerList.grdData3 = 
      [
        {
          dataField: 'CRT_BY',
          caption: this.$t('crt_by'),
          cellclassname: this.cellClassName3,
        },
        {
          dataField: 'CRT_DT',
          caption: this.$t('crt_date'),
          cellclassname: this.cellClassName3,
        },
        {
          dataField: 'MOD_BY',
          caption: this.$t('mod_by'),
          cellclassname: this.cellClassName3,
        },
        {
          dataField: 'MOD_DT',
          caption: this.$t('mod_date'),
          cellclassname: this.cellClassName3,
        },
        {
          dataField: 'GROUP_CODE',
          caption: this.$t('group_code'),
          cellclassname: this.cellClassName3,
        },
        {
          caption: this.$t('old'),
          columns: [
            {
              dataField: 'ACCESS_TIME_CODE_OLD',
              caption: this.$t('access_time_code_1'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'ACCESS_TIME_CODE_2_OLD',
              caption: this.$t('access_time_code_2'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'ACCESS_TIME_CODE_3_OLD',
              caption: this.$t('access_time_code_3'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'ACCESS_TIME_CODE_4_OLD',
              caption: this.$t('access_time_code_4'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'FROM_DT_OLD',
              caption: this.$t('from_date'),
              dataType: "date",
              format: this.curLang.DATE_FORMAT,
              cellclassname: this.cellClassName3,
            },
            {
              dataField: 'TO_DT_OLD',
              caption: this.$t('to_date'),
              dataType: "date",
              format: this.curLang.DATE_FORMAT,
              cellclassname: this.cellClassName3,
            },
          ]
        },
        {
          caption: this.$t('new'),
          columns: [
            {
              dataField: 'ACCESS_TIME_CODE_NEW',
              caption: this.$t('access_time_code_1'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'ACCESS_TIME_CODE_2_NEW',
              caption: this.$t('access_time_code_2'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'ACCESS_TIME_CODE_3_NEW',
              caption: this.$t('access_time_code_3'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'ACCESS_TIME_CODE_4_NEW',
              caption: this.$t('access_time_code_4'),
              cellclassname: this.cellClassName3,
              lookup: {
                displayExpr: 'NAME',
                valueExpr: 'CODE',
                dataSource: this.dataGridList.accessTimeCodeList,
              },
            },
            {
              dataField: 'FROM_DT_NEW',
              caption: this.$t('from_date'),
              dataType: "date",
              format: this.curLang.DATE_FORMAT,
              cellclassname: this.cellClassName3,
            },
            {
              dataField: 'TO_DT_NEW',
              caption: this.$t('to_date'),
              dataType: "date",
              format: this.curLang.DATE_FORMAT,
              cellclassname: this.cellClassName3,
            },
          ]
        },
      ];
    },
  },
};
</script>
