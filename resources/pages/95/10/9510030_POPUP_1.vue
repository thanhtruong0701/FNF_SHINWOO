<template>
<v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("get_cost_center") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col md="4">IN DEPARTMENT</v-col>
        <v-col md="4">{{ this.txtDeptName }}</v-col>
        <v-col md="2">
          <div class="d-flex justify-center">
            <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onClick('add')" btn_type="icon" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')" btn_type="icon" />
            <BaseButton icon_type="undelete" :btn_text="$t('undelete')" @onclick="onClick('undelete')" btn_type="icon" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')" btn_type="icon" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView ref="grdIN" :setting="true" :multiselect="true" :height="limitHeightGrdIN" :header="headerGrdIN" selectionmode="singlerow" :autoresize="false" sel_procedure="LG_SEL_9510030_2_POPUP_NOCACHE" upd_procedure="LG_UPD_9510030_2_POPUP" :filter_paras="[this.txtDeptInPK]" :update_paras="paraUpdGrdIN">
        </BaseGridView>
      </v-row>

      <v-row dense>
        <v-col md="4">OUT DEPARTMENT</v-col>
        <v-col md="4">{{ this.txtDeptName }}</v-col>
        <v-col md="2">
          <div class="d-flex justify-center">
            <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onClick('addOUT')" btn_type="icon" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('deleteOUT')" btn_type="icon" />
            <BaseButton icon_type="undelete" :btn_text="$t('undelete')" @onclick="onClick('undeleteOUT')" btn_type="icon" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('saveOUT')" btn_type="icon" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView ref="grdOUT" :setting="true" :multiselect="true" :height="limitHeightGrdOUT" :header="headerGrdIN" selectionmode="singlerow" :autoresize="false" sel_procedure="LG_SEL_9510030_3_POPUP_NOCACHE" upd_procedure="LG_UPD_9510030_3_POPUP" :filter_paras="[this.txtDeptInPK]" :update_paras="paraUpdGrdIN">
        </BaseGridView>
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
// form tham khảo 4025000, 5070010, 8040070, 8050050
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default () {
        return [];
      },
    },
    txtDeptPK: {
      type: Number,
      default: "",
    },
    txtDeptName: {
      type: String,
      default: "",
    },
  },

  components: {},

  data: () => ({
    headerGrdView: [],
    dialogIsShow: false,
    txtDeptInPK: "",
    headerGrdIN: [],
    paraUpdGrdIN: ["PK", "TLG_PO_DEPT_PK", "POINT_ID"],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        // bi loi delay nen phai setimeout, code chay nhanh nen chua kip load ref cua popup.
        setTimeout(() => {
          this.txtDeptInPK = this.txtDeptPK;
          this.$refs.grdIN.loadData();
          this.$refs.grdOUT.loadData();
        }, 10);
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdIN() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.4;
      }
    },
    limitHeightGrdOUT() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.4;
      }
    },
  },

  methods: {
    onClick(action) {
      const randPK = parseInt(Math.random(2) * 1000);
      switch (action) {
        case "add":
          this.$refs.grdIN.addRowStruct({
            PK: randPK,
            TLG_PO_DEPT_PK: this.txtDeptPK,
            POINT_ID: 0,
            POINT_NAME: "",
          });
          break;
        case "delete":
          this.$refs.grdIN.deleteRows();
          break;
        case "undelete":
          this.$refs.grdIN.unDeleteRows();
          break;
        case "save":
          this.$refs.grdIN.saveData();
          break;
        case "addOUT":
          this.$refs.grdOUT.addRowStruct({
            PK: randPK,
            TLG_PO_DEPT_PK: this.txtDeptPK,
            POINT_ID: 1,
            POINT_NAME: "",
          });
          break;
        case "deleteOUT":
          this.$refs.grdOUT.deleteRows();
          break;
        case "undeleteOUT":
          this.$refs.grdOUT.unDeleteRows();
          break;
        case "saveOUT":
          this.$refs.grdOUT.saveData();
          break;
      }
    },
    async getDataList() {},
    initHeader() {
      this.headerGrdIN = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "TLG_PO_DEPT_PK",
          caption: this.$t("tlg_po_dept_pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "POINT_ID",
          caption: this.$t("point_id"),
          width: 120,
          hidden: false,
          allowEditing: true,
          type: "number",
        },
        {
          dataField: "POINT_NAME",
          caption: this.$t("point_name"),
          width: 120,
          hidden: false,
          allowEditing: true,
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     type: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
