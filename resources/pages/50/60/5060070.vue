<template>
<v-container fluid class="px-0 py-0">
  <v-row dense class="mt-3">
    <v-col md="2" sm="12">
      <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing" :label="$t('group')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.groupList" v-model="modelVal.lstGroup"></v-select>
    </v-col>
    <v-col md="2" sm="12">
      <v-text-field dense hide-details clearable :disabled="isProcessing" :loading="isProcessing" :label="$t('item')" v-model="modelVal.txtItem" @keypress.enter="onClick('search')">
      </v-text-field>
    </v-col>
    <v-col md="2" sm="12">
      <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing" :label="$t('wh_tree')" item-value="PK" item-text="TEXT" :items="dataList.whTreeList" v-model="modelVal.lstWHTree"></v-select>
    </v-col>
    <v-col md="1" sm="12">
      <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing" :label="$t('wh_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.whTypeList" v-model="modelVal.lstWHType"></v-select>
    </v-col>
    <v-col md="1" sm="12">
      <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing" :label="$t('wh')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.whList" v-model="modelVal.lstWH">
      </v-select>
    </v-col>
    <v-col md="1" sm="12">
      <v-select dense hide-details :disabled="isProcessing" :loading="isProcessing" :label="$t('use')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.useList" v-model="modelVal.lstUse">
      </v-select>
    </v-col>
    <v-col md="1" sm="6">
      <DatePicker dense hide-details :label="$t('from')" :type="'month'" @returnValue="modelVal.dtFrom = $event" :disabled="isProcessing" :loading="isProcessing">
      </DatePicker>
    </v-col>
    <v-col md="1" sm="6">
      <DatePicker dense hide-details :label="$t('to')" :type="'month'" @returnValue="modelVal.dtTo = $event" :disabled="isProcessing" :loading="isProcessing">
      </DatePicker>
    </v-col>
    <v-col md="1" sm="12" class="text-center">
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile :color="currentTheme" :loading="isProcessing" @click="onClick('search')" v-on="on">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("search") }}</span>
      </v-tooltip>
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile color="green" :disabled="isProcessing" @click="onClick('btnReport')" v-on="on">
            <v-icon>mdi-file-excel</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("report", "common") }}</span>
      </v-tooltip>
    </v-col>
  </v-row>
  <v-row dense class="mt-2">
    <v-col md="12" sm="12">
      <DataGridView ref="dataGrid" column-resizing-mode="widget" :auto_load="false" @is_process="isProcessing=$event" select_mode="MultipleHideBox" :max_height="this.windowHeight - 230" :header="dataList.headerGrid" sel_procedure="LG_SEL_5060070" :filter_paras="[
            this.modelVal.lstGroup,
            this.modelVal.txtItem,
            this.modelVal.lstWHTree,
            this.modelVal.lstWHType,
            this.modelVal.lstWH,
            this.modelVal.lstUse,
            this.modelVal.dtFrom,
            this.modelVal.dtTo,
          ]" @onCellPrepared="onCellPreparedDataGrid" />
    </v-col>
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    DataGridView: () =>
      import("@/components/control/DataGridView"),
    DatePicker: () =>
      import("@/components/control/DatePicker"),
  },

  data: () => ({
    dataList: {
      headerGrid: [],
      updateParasGrid: [],
      groupList: [],
      whTreeList: [],
      whTypeList: [],
      whList: [],
      useList: [],
    },
    modelVal: {
      lstGroup: null,
      lstWHTree: null,
      lstWHType: null,
      lstWH: null,
      lstUse: null,
      txtItem: null,
      dtFrom: null,
      dtTo: null,
    },
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  async created() {
    this.initView();
    this.initViewAsync();
  },

  methods: {

    async LG_LST_5060070(action) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5060070",
        para: [action],
      };

      switch (action) {
        case "GROUP":
          this.dataList.groupList = await this._dsoCall(dso, "select", false);
          this.dataList.groupList.unshift({
            CODEKEY: null,
            CODEDESC: "All"
          });
          this.modelVal.lstType = null;
          break;
        case "WHTYPE":
          this.dataList.whTypeList = await this._dsoCall(dso, "select", false);
          this.dataList.whTypeList.unshift({
            CODEKEY: null,
            CODEDESC: "All"
          });
          this.modelVal.lstWHType = null;
          break;
        case "WH":
          this.dataList.whList = await this._dsoCall(dso, "select", false);
          this.dataList.whList.unshift({
            CODEKEY: null,
            CODEDESC: "All"
          });
          this.modelVal.lstType = null;
          break;
        case "USE":
          this.dataList.useList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstUse = "Y";
          break;
      }
    },

    onReport01() {
      setTimeout(() => {
        this.$refs.dataGrid.exportToExcelDefault()
        this.$refs.dataGrid.exportToExcel()
      }, 500);
    },
    onClick(obj) {
      switch (obj) {
        case "btnReport":
          this.onReport01()
          break;
        case "search":
          this.processHeader();
          this.$refs.dataGrid.loadData();
          break;
      }
    },

    processHeader() {
        this.dataList.headerGrid = [
          { dataField: "ITEM_GROUP", caption: this.$t("group"), allowEditing: false, allowMerge: true, fixed: true, }, 
          { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, fixed: true, }, 
          { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, fixed: true, }, 
          { dataField: "UOM", caption: this.$t("uom"), allowEditing: false, }, ];

      let formYear = this.modelVal.dtFrom <= this.modelVal.dtTo ? this.modelVal.dtFrom : this.modelVal.dtTo;
      let toYear = this.modelVal.dtFrom <= this.modelVal.dtTo ? this.modelVal.dtTo : this.modelVal.dtFrom;

      var fy = formYear.substring(0, 4);
      var ty = toYear.substring(0, 4);

      var fm = formYear.substring(4, 6);
      var tm = toYear.substring(4, 6);

      var dtBegin = fy + fm;

      if (fy === ty) {
        for (var i = fm; i <= tm; i++) {
          var iInt = parseInt(i);
          let fieldCaption = (iInt < 10 ? "0" + iInt : iInt) + "-" + fy;
          let fieldName = fy + (iInt < 10 ? "0" + iInt : iInt);
          var dtCurrent = fy + i;
          this.dataList.headerGrid.push(this.pushColumn(fieldName, fieldCaption, dtBegin, dtCurrent));
        }
      } else {
        for (var i = fm; i <= 12; i++) {
          var iInt = parseInt(i);
          let fieldCaption = (iInt < 10 ? "0" + iInt : iInt) + "-" + fy;
          let fieldName = fy + (iInt < 10 ? "0" + iInt : iInt);
          var dtCurrent = fy + i;
          this.dataList.headerGrid.push(this.pushColumn(fieldName, fieldCaption, dtBegin, dtCurrent));
        }

        for (var i = parseInt(fy) + 1; i < ty; i++) {
          for (var j = 1; j <= 12; j++) {
            var iInt = parseInt(j);
            let fieldCaption = (iInt < 10 ? "0" + iInt : iInt) + "-" + i;
            let fieldName = i + (iInt < 10 ? "0" + iInt : iInt);
            var dtCurrent = i + j;
            this.dataList.headerGrid.push(this.pushColumn(fieldName, fieldCaption, dtBegin, dtCurrent));
          }
        }

        for (var i = 1; i <= tm; i++) {
          var iInt = parseInt(i);
          let fieldCaption = (iInt < 10 ? "0" + iInt : iInt) + "-" + ty;
          let fieldName = ty + "" + (iInt < 10 ? "0" + iInt : iInt);
          var dtCurrent = ty + i;
          this.dataList.headerGrid.push(this.pushColumn(fieldName, fieldCaption, dtBegin, dtCurrent));
        }
      }
    },

    pushColumn(fieldName, fieldCaption, dtBegin, dtCurrent) {
      let col;
      if (dtBegin == dtCurrent) {
        col = {
          dataField: fieldName,
          caption: fieldCaption,
          allowEditing: false,
          columns: [{ dataField: fieldName + "_BEGIN", caption: this.$t("begin"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
          { dataField: fieldName + "_IN", caption: this.$t("in"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
          { dataField: fieldName + "_OUT", caption: this.$t("out"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
          { dataField: fieldName + "_END", caption: this.$t("end"), allowEditing: false, dataType: 'number', formatFloat: 2, }],
        };
      } else {
        col = {
          dataField: fieldName,
          caption: fieldCaption,
          allowEditing: false,
          columns: [{ dataField: fieldName + "_IN", caption: this.$t("in"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
          { dataField: fieldName + "_OUT", caption: this.$t("out"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
          { dataField: fieldName + "_END", caption: this.$t("end"), allowEditing: false, dataType: 'number', formatFloat: 2, }],
        };
      }
      return col;
    },

    onCellPreparedDataGrid(e) {
      if (e.column.caption === "end") {
        e.cellElement.bgColor = "#FFFFCC";
      }
    },

    async initViewAsync() {
      this.LG_LST_5060070("GROUP");
      this.LG_LST_5060070("WHTYPE");
      this.LG_LST_5060070("WH");
      this.LG_LST_5060070("USE");
      this.dataList.whTreeList = await this._getWHTree(this.user.PK);
      this.dataList.whTreeList.unshift({
        PK: null,
        TEXT: "All"
      });
    },

    async initView() {
      var yearCur = new Date().getFullYear();
      var monthCur = new Date().getMonth() + 1;
      var dateCur = yearCur + monthCur;

        this.dataList.headerGrid = [{ dataField: "ITEM_GROUP", caption: this.$t("group"), allowEditing: false, allowMerge: true, fixed: true, }, 
            { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, fixed: true, }, 
            { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, fixed: true, }, 
            { dataField: "UOM", caption: this.$t("uom"), allowEditing: false, }, 
            {
            dataField: dateCur,
            caption: monthCur + "-" + yearCur,
            allowEditing: false,
            columns: [{ dataField: dateCur + "_BEGIN", caption: this.$t("begin"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
                { dataField: dateCur + "_IN", caption: this.$t("in"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
                { dataField: dateCur + "_OUT", caption: this.$t("out"), allowEditing: false, dataType: 'number', formatFloat: 2, }, 
                { dataField: dateCur + "_END", caption: this.$t("end"), allowEditing: false, dataType: 'number', formatFloat: 2, }],
        }, ];
    },
  },
};
</script>
