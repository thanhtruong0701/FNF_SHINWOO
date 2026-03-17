<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-dialog max-width="1600" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          P/R CHECKING: P/O DETAIL
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-2">
          <v-row class="pt-2" dense>
            <v-col md="2">
              <BaseDatePicker
                v-model="currentDate"
                :label="$t('current_dt')"
                start
              />
            </v-col>
            <v-col md="1"> </v-col>
            <v-col md="1">
              <b> Dept </b>
            </v-col>
            <v-col md="2">
              <p>{{ send_data.data.BUDGET }}</p>
            </v-col>
            <v-col md="1"> </v-col>
            <v-col md="1">
              <b> Ref No </b>
            </v-col>
            <v-col md="2">
              <p>{{ send_data.data.PR_NO }}</p>
            </v-col>
          </v-row>
          <v-row dense>
            <BaseGridView
              column-resizing-mode="widget"
              ref="grdView"
              :headertype="1"
              :multiselect="true"
              :height="limitHeightGrd"
              :header="headerGrdView"
              sel_procedure="LG_SEL_3010038_POPUP_1_NOCACHE"
              :filter_paras="[this.send_data.data.PK]"
            >
            </BaseGridView>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: {
    send_data: {
      type: Object,
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    currentDate: "",
  }),

  async created() {
    this.initHeader();
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        this.currentDate = this.send_data.data.REQ_DATE.split("-").join("");
        setTimeout(() => {
          this.$refs.grdView.loadData();
        }, 10);
      }
    },
    currentDate(val) {
      setTimeout(() => {
        this.$refs.grdView.loadData();
      }, 10);
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.73;
      }
    },
  },

  methods: {
    changeBackground1(row, columnfield, value, rowdata) {
      return  "cellChanged301003801" ;
    },
    changeBackground2(row, columnfield, value, rowdata) {
      return "cellChanged301003802" ;
    },

    onClose() {
      this.dialogIsShow = !this.dialogIsShow;
    },
    onClickCell(cell) {},
    onDblClickCell(cell) {},
    onClick(action) {
      switch (action) {
        case "search":
          break;
        case "select":
          break;
        case "excel":
          break;
      }
    },

    initHeader() {
      this.headerGrdView = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 100,
          // dataType: "date",
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 200,
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 350,
          cellclassname: this.changeBackground2,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "REF_NO",
          caption: this.$t("ref_no"),
          width: 120,
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "REQ_QTY",
          caption: this.$t("req_qty"),
          format: "###,###,###.##",
          cellclassname: this.changeBackground1,
          width: 100,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_QTY",
          caption: this.$t("po_qty"),
          format: "###,###,###.##",
          cellclassname: this.changeBackground1,
          width: 100,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          width: 120,
          cellclassname: this.changeBackground2,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_UOM",
          caption: this.$t("po_uom"),
          width: 100,
          cellclassname: this.changeBackground2,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_AMT",
          caption: this.$t("po_amt"),
          format: "###,###,###.##",
          cellclassname: this.changeBackground2,
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "VAT_RATE",
          caption: this.$t("vat_rate"),
          width: 120,
          dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "VAT_AMOUNT",
          caption: this.$t("vat_amount"),
          width: 120,
          format: "###,###,###.##",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "OTHERS_EXPENSE",
          caption: this.$t("others_expense"),
          width: 120,
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "TOTAL_AMT",
          caption: this.$t("total_amt"),
          format: "###,###,###.##",
          cellclassname: this.changeBackground2,
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width: 350,
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
      ];
    },
  },
};
</script>
<style>
.cellChanged301003801 {
  background-color: #ffffcc !important;
  font-weight: bold;
}
.cellChanged301003802 {
  font-weight: bold;
}
</style>