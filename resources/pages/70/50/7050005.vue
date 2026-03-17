<template>
  <v-container fluid v-resize="onResize">
    <v-row align="center" justify="center">
      <v-col cols="2">
        <BaseDatePicker
          v-model="selectedMonth"
          month
          outlined
          default
          :label="$t('from_month')"
        ></BaseDatePicker>
      </v-col>
      <v-col cols="2">
        <BaseDatePicker
          v-model="selectedMonth2"
          month
          outlined
          default
          :label="$t('to_month')"
        ></BaseDatePicker>
      </v-col>
      <v-col cols="2" class="py-1">
        <v-text-field
          clearable
          dense
          hide-details
          :label="$t('cnt')"
          v-model="txtCnt"
        ></v-text-field>
      </v-col>
      <v-col cols="6">
        <div class="d-flex align-center justify-end">
          <BaseButton
            btn_type="icon"
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="search"
          />
          <BaseButton
            btn_type="icon"
            icon_type="excel"
            :btn_text="$t('print')"
            @onclick="printReport"
          />
        </div>
      </v-col>
      <v-col cols="12">
        <DataGridView
          select_mode="Single"
          ref="dataGrid"
          :max_height="100"
          sel_procedure="AC_SEL_ER00050_2_NJ"
          :filter_paras="[selectedMonth, selectedMonth2, txtCnt]"
          :header="headers"
          @onRowPrepared="onRowPrepared"
        />
      </v-col>
      <v-col cols="12">
        <DataGridView
          select_mode="Single"
          ref="dataGrid2"
          :max_height="600"
          sel_procedure="AC_SEL_ER00050_1_2_NJ"
          :filter_paras="[selectedMonth, selectedMonth2, txtCnt]"
          :header="headers2"
          @onRowPrepared="onRowPrepared2"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  data() {
    return {
      // set it in here
      selectedMonth: "",
      selectedMonth2: "",
      txtCnt: "20",
    };
  },

  created() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

    headers() {
      return [
        {
          dataField: "AMT_10",
          caption: this.$t("amt_10"),
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "AMT_20",
          caption: this.$t("amt_20"),
          allowEditing: false,
          alignment: "right",
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "AMT_30",
          caption: this.$t("amt_30"),
          allowEditing: false,
          alignment: "right",
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "AMT_TTL",
          caption: this.$t("amt_ttl"),
          allowEditing: false,
          alignment: "right",
          dataType: "number",
          formatFloat: 0,
        },
      ];
    },
    headers2() {
      return [
        {
          dataField: "MYRANK",
          caption: this.$t("myrank"),
          allowEditing: false,
        },
        {
          dataField: "",
          caption: this.$t("type10"),
          allowEditing: false,
          columns: [
            {
              dataField: "ITEM_NAME_10",
              caption: this.$t("item_name_10"),
              allowEditing: false,
            },
            {
              dataField: "QTY_10",
              caption: this.$t("qty_10"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',                
            },
            {
              dataField: "AMT_10",
              caption: this.$t("amt_10"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',                
            },
            {
              dataField: "RATIO_10",
              caption: this.$t("ratio_10"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 2 ,
              summaryType: 'sum',                
            },
          ],
        },
        {
          dataField: "",
          caption: this.$t("type20"),
          allowEditing: false,
          columns: [
            {
              dataField: "ITEM_NAME_20",
              caption: this.$t("item_name_20"),
              allowEditing: false,
            },
            {
              dataField: "QTY_20",
              caption: this.$t("qty_20"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',                
            },
            {
              dataField: "AMT_20",
              caption: this.$t("amt_20"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',                
            },
            {
              dataField: "RATIO_20",
              caption: this.$t("ratio_20"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 2 ,
              summaryType: 'sum',                
            },
          ],
        },
        {
          dataField: "",
          caption: this.$t("type30"),
          allowEditing: false,
          columns: [
            {
              dataField: "ITEM_NAME_30",
              caption: this.$t("item_name_30"),
              allowEditing: false,
            },
            {
              dataField: "QTY_30",
              caption: this.$t("qty_30"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',                
            },
            {
              dataField: "AMT_30",
              caption: this.$t("amt_30"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',  
            },
            {
              dataField: "RATIO_30",
              caption: this.$t("ratio_30"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 2 ,
              summaryType: 'sum',  
            },
          ],
        },
        {
          dataField: "",
          caption: this.$t("typettl"),
          allowEditing: false,
          columns: [
            {
              dataField: "ITEM_NAME_TTL",
              caption: this.$t("item_name_ttl"),
              allowEditing: false,
              alignment: "right",
            },
            {
              dataField: "TTL_QTY",
              caption: this.$t("qty_ttl"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',              
            },
            {
              dataField: "AMT_TTL",
              caption: this.$t("amt_ttl"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 0 ,
              summaryType: 'sum',              
            },
            {
              dataField: "RATIO_TTL",
              caption: this.$t("ratio_ttl"),
              allowEditing: false,
              alignment: "right",
              formatFloat: 2 ,
              summaryType: 'sum',              
            },
          ],
        },
      ];
    },
  },

  methods: {

    async search() {
      this.$refs.dataGrid.loadData();
      this.$refs.dataGrid2.loadData();
    },

    async printReport() {
      console.log("printReport");
      let today = new Date();
      var param = [
        {
            P_MONTH: this.selectedMonth,
            P_MONTH2: this.selectedMonth2,
            P_CNT: this.txtCnt
        },
      ];
      // File name use for save as file
      var file_nm = "rpt_7050005" + "_" + this.user.USER_ID + ".xlsx";
      var url_path = "/report/rpt7050005/rpt7050005_01";
      try {
        const result = await this.$axios.$get(url_path, {
          responseType: "blob",
          params: { para: param },
        });
        this._ExcelSaveAs(result, file_nm);
      } catch (e) {
        this.showNotification("danger", e.message, "", 4000);
      }
    },
  },
};
</script>
