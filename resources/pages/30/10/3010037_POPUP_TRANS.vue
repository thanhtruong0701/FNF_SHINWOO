<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-dialog max-width="1600" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          P/R CHECKING: TRANSFER DETAIL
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
              <p>{{ send_data.data.DEPT_NAME }}</p>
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
              sel_procedure="LG_SEL_3010037_POPUP_3_NOCACHE"
              :filter_paras="[this.send_data.data.TLG_PO_PR_D_PK]"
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
          dataField: "PO_NO",
          caption: this.$t("po_no"),
          width: 120,
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_DATE",
          caption: this.$t("po_date"),
          width: 120,
          dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 100,
          // dataType: "date",
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          // dataType: "date",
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
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_UOM",
          caption: this.$t("po_uom"),
          width: 100,
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "REQ_QTY",
          caption: this.$t("req_qty"),
          width: 100,
          // dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_QTY",
          caption: this.$t("po_qty"),
          width: 100,
          // dataType: "date",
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
<style scoped>
</style>