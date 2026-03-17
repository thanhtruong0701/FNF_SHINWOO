<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="py-0 px-1" v-resize="onResize">
  <v-row no-gutters>
    <v-col cols="12">
      <v-card id="panelSearch" outlined class="mb-2">
        <v-row align="center" class="px-2">
          <v-container fluid class="">
            <v-row dense align="center" justify="space-between">
              <v-col cols="4">
                <BaseInput v-model="txt_Tag_Id" :label="$t('tag_id')" @keyPressEnter="onSearch()" />
              </v-col>
              <v-col cols="4">
                <BaseInput v-model="txt_Tag_Nm" :label="$t('tag_nm')" @keyPressEnter="onSearch()" />
              </v-col>
              <v-col cols="4">
                <div class="d-flex align-center justify-end">
                  <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch()" />
                  <BaseButton btn_type="icon" icon_type="new" :btn_text="$t('new')" :disabled="false" @onclick="onAdd()" />
                  <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onSave()" />
                  <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="onDelete()" />
                </div>
              </v-col>
            </v-row>
          </v-container>
        </v-row>
      </v-card>
      <v-card>
        <v-row align="center" no-gutters>
          <BaseGridView ref="grdTags" :header="grdHeader" sel_procedure="mes_sel_mebs010_select_tags_all" :multiselect="true" :headertype="1" :filter_paras="[txt_Tag_Id, txt_Tag_Nm, '']" :height="gridHeight" upd_procedure="mes_upd_mebs010_tags_data" :editable="true" @cellClick="onCellClick" :update_paras="[ 'pk', 'tag_id', 'tag_nm', 'standard', 's_min', 's_max', 'alarm_min', 'alarm_max', 'min', 'max', 'colour', 'remark', 'uom', 'mt_comcode', ]" />
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <color-picker ref="refColorDialog" @callBackData="onCallBackColor" :inputColor="selectedColor" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";
import ColorDialog from "@/components/part/10/controls/hr_color_picker.vue";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    "color-picker": ColorDialog,
  },
  /*############### data ##########################*/
  data: () => ({
    txt_Tag_Id: "",
    txt_Tag_Nm: "",
    selectedColor: "",
    selectedCellIndex: "",
  }),
  /*############### created #######################*/
  created() {
    //this.initMstData();
    // this.initMstPara();
  },
  /*############### watch ######################*/
  watch: {},
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this.formContainerHeight - 200;
    },
    masterContainerHeight() {
      return (this.formContainerHeight - 48) / 2;
    },
    grdHeader() {
      return [
        { field: "pk", width: 50, title: "pk", alignment: "center", },
        { field: "tag_id", width: 180, title: "tag_id", alignment: "center", allowEditing: true, },
        { field: "tag_nm", width: 150, title: "tag_nm", alignment: "center", allowEditing: true, },
        { field: "vers", width: 60, title: "version", alignment: "center", },
        { field: "standard", width: 150, title: "standard", alignment: "center", type: "number", formatFloat: 2, allowEditing: true, },
        { field: "s_min", width: 150, title: "s_min", alignment: "center", type: "number", formatFloat: 2, allowEditing: true, },
        { field: "s_max", width: 150, title: "s_max", alignment: "center", type: "number", formatFloat: 2, allowEditing: true, },
        { field: "alarm_min", width: 150, title: "alarm_min", alignment: "center", type: "number", formatFloat: 2, allowEditing: true, },
        { field: "alarm_max", width: 150, title: "alarm_max", alignment: "center", type: "number", formatFloat: 2, allowEditing: true, },
        { field: "min", width: 150, title: "filter_min", alignment: "right", type: "number", formatFloat: 2, allowEditing: true, },
        { field: "max", width: 150, title: "filter_max", alignment: "right", type: "number", formatFloat: 2, allowEditing: true, },
        { field: "colour", width: 100, title: "colour", alignment: "center", allowEditing: true, cellsrenderer: this.myCellHTML, },
        { field: "remark", width: 200, title: "remark", alignment: "center", allowEditing: true, },
        { field: "uom", width: 100, title: "uom", alignment: "center", allowEditing: true, },
        { field: "mt_comcode", width: 100, title: "mt_comcode", alignment: "center", allowEditing: true, },
      ];
    },
  },
  /*############### mounted #######################*/
  mounted() {},

  /*############### methods #######################*/
  methods: {
    async onCellClick(row) {
      if (!row.column.editable) {
        return;
      }
      if (row.column.datafield == "colour") {
        this.openColorPicker(row);
      }
    },
    openColorPicker(data) {
      this.selectedCellIndex = data.rowindex;
      this.$refs.refColorDialog.dialogIsShow = true;
    },
    onCallBackColor(value) {
      this.$refs.grdTags.onSet("colour", value, true, this.selectedCellIndex);
    },
    async onProcessConfirm(action) {
      // this.actionProcess = action;
      //this.actionDialog = true;

      let promise = Swal.fire({
        icon: "question",
        title: this.$t("do_you_want_to" + "_" + action.toLowerCase()),
        showCancelButton: true,
        confirmButtonText: this.$t("yes"),
        cancelButtonText: this.$t("no"),
      }).then((result) => {
        if (result.isConfirmed) {
          if (action === "SAVE_DATA") {
            this.onSave();
          } else if (action === "DELETE_DATA") {
            this.onDelete();
          }
        }
      });

      await promise;
    },

    onSearch() {
      this.$refs.grdTags.loadData();
    },
    onAdd() {
      this.$refs.grdTags.addRow();
    },

    async onSave() {
      let requireCol = ["tag_id", "tag_nm", "mt_comcode"];
      let validate = this.$refs.grdTags.onCheckValid(requireCol);
      if (validate) {
        this.$refs.grdTags.saveData();
      }
    },
    ///Begin Hàm validate input///
    checkData() {
      return true;
    },
    ///End Hàm validate input///
    onDelete() {
      this.$refs.grdTags.onSetMarkedDelete(true);
    },
    myCellHTML(row, column, value, cellhtml) {
      //this fuction is to create a html string for the chart to render in the grid
      let html_children = "";

      // for (let i = 0; i < value.length; i++) {
      //   const e = value[i];
      //   let color = "";
      //   switch (e.type) {
      //     case "operating":
      //       color = "#3171D3";
      //       break;
      //     case "none_operating":
      //       color = "#CA0A28";
      //       break;
      //     case "blank":
      //       color = "#808080";
      //       break;
      //   }
      //   if (value.length <= 1) {
      //     html_children =
      //       html_children +
      //       "<div style='background-color:" +
      //       color +
      //       ";height:50%; width:" +
      //       100 +
      //       "%!important'></div>";
      //   } else {
      //     html_children =
      //       html_children +
      //       "<div style='background-color:" +
      //       color +
      //       ";height:50%; width:" +
      //       (e.time / 60) * 100 +
      //       "%!important'></div>";
      //   }
      // }
      if (value == '' || value == null) {
        value = "#CA0A28"
      }
      let html =
        `<did style='height:100%;width:100%;display: flex;align-items: center;justify-content: center'>
           <span style="background-color:${value};height:80%;width:80%;border-radius: 5px;display: flex;align-items: center;justify-content: center;color:white"><p>${value}</p></span>
        </div>`;
      return html;
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
