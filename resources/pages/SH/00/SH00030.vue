<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense="" align="center" justify="space-between">
        <v-col lg="3" cols="12">
          <BaseInput :label="$t('color')" v-model="color" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseSelect :label="$t('plant')" :lstData="plantList" v-model="selectedPlant" item-value="CODE" item-text="NAME" />
        </v-col>
        <v-col lg="3" cols="12">
          <div class="d-flex align-center justify-end">
            <span class="primary6--text">{{ totalRows }} {{ $t('items') }}</span>
            <v-spacer></v-spacer>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onBtnClick('search')" />
            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onBtnClick('add')" />
            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onBtnClick('delete')" />
            <BaseButton btn_type="icon" icon_type="undelete" :btn_text="$t('undelete')" @onclick="onBtnClick('undelete')" />
            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onBtnClick('save')" />
          </div>
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="MultipleHideBox" 
            ref="dataGrid" 
            :max_height="limitHeight" 
            sel_procedure="SP_SEL_SH00030" 
            upd_procedure="SP_UPD_SH00030"
            :filter_paras="[color, selectedPlant]" 
            :update_paras="[ 'PK', 'COLOR_CODE', 'COLOR_LOCAL_NAME', 'COLOR_ENG_NAME', 'COLOR_FOREIGN_NAME', 'TCO_BUSPLACE_PK' ]"
            :header="headers"
            @rowCount="totalRows = $event"
          />
        </v-col>
      </v-row>
    </v-container>
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  data:()=>({
    color: "",
    plantList: [],
    selectedPlant: "",
    totalRows: 0
  }),

  async created() {
    const dso = { type: "list", selpro: "lg_sel_tco_busplace_factory", para: ["", "F1,F2"] };
    const result = await this._dsoCall(dso, "select");
    this.plantList = result ? [...result] : [];
  },

  computed: {
    headers() {
      return [
        { 
          dataField: 'COLOR_CODE', 
          caption: this.$t('color_code')
        },
        { 
          dataField: 'COLOR_LOCAL_NAME', 
          caption: this.$t('color_local_name'),
        },
        { 
          dataField: 'COLOR_ENG_NAME', 
          caption: this.$t('color_eng_name')
        },
        { 
          dataField: 'COLOR_FOREIGN_NAME', 
          caption: this.$t('color_foreign_name')
        }
      ]
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*90)/100)
    }
  },

  methods: {
    onBtnClick(type) {
      switch (type) {
        case "search":
          this.$refs.dataGrid.loadData();
          break;
        case "add":
          this.$refs.dataGrid.addRowStruct({
            PK: "",
            COLOR_CODE: "",
            COLOR_LOCAL_NAME: "",
            COLOR_ENG_NAME: "",
            COLOR_FOREIGN_NAME: "",
            TCO_BUSPLACE_PK: this.selectedPlant
          })
          break;
        case "delete":
          this.$refs.dataGrid.deleteRows();
          break;
        case "undelete":
          this.$refs.dataGrid.unDeleteRows();
          break;
        case "save":
          this.$refs.dataGrid.saveData();
          break;
        default:
          break;
      }
    }
  }
}
</script>